import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

const BAR_STAGGERS = [0.18, 0.05, 0.26, 0.1, 0.0, 0.14, 0.24, 0.07, 0.2];

const HORIZON_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// Analytical anti-aliased (fwidth) infinite 3D ground plane: zero fixed lines, zero moire
const HORIZON_FRAGMENT = `
  uniform vec2 uRes;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec3 bg = vec3(0.847, 1.0, 0.243); // #D8FF3E
    vec3 ink = vec3(0.035, 0.043, 0.055); // #090B0E

    // Normalized screen coordinates centered at horizon
    vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / max(uRes.y, 1.0);
    float horizonY = 0.06;

    // Above horizon: pure solid Acid Volt sky
    if (p.y >= horizonY) {
      gl_FragColor = vec4(bg, 1.0);
      return;
    }

    // True ray-plane projection onto y = -1.2 ground plane
    float depth = 1.15 / max(horizonY - p.y, 0.002);
    vec2 world = vec2(p.x * depth, depth + uTime * 1.45);

    // Subtle lateral architectural drift so every axis glides organically
    world.x += sin(uTime * 0.28) * 0.45;

    // Analytical anti-aliased grid via screen-space derivatives
    vec2 gridCoord = world * 0.95;
    vec2 grid = abs(fract(gridCoord - 0.5) - 0.5) / max(fwidth(gridCoord), 0.0005);
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);

    // Exponential distance fog melting completely into #D8FF3E at the horizon
    float fog = exp(-depth * 0.075);
    float nearFade = smoothstep(0.0, 0.06, horizonY - p.y);
    float alpha = line * fog * nearFade * 0.36;

    vec3 col = mix(bg, ink, clamp(alpha, 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function ToronFinaleWebGL() {
  const wipeTrackRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<Array<HTMLDivElement | null>>([]);
  const invertTitleRef = useRef<HTMLDivElement>(null);
  const glMountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = wipeTrackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      barRefs.current.forEach((b) => {
        if (b) b.style.transform = 'scaleY(1)';
      });
      return;
    }

    const st = ScrollTrigger.create({
      trigger: track,
      start: 'top 65%',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        barRefs.current.forEach((b, i) => {
          if (!b) return;
          const delay = BAR_STAGGERS[i] ?? 0;
          const local = Math.min(1, Math.max(0, (p - delay) / (1 - delay)));
          const eased = 1 - Math.pow(1 - local, 2.1);
          b.style.transform = `scaleY(${eased})`;
        });

        if (invertTitleRef.current) {
          invertTitleRef.current.style.transform = `scale(${0.92 + p * 0.08})`;
        }
      },
    });

    return () => st.kill();
  }, []);

  // Glitch-free WebGL analytical GLSL horizon shader
  useEffect(() => {
    const mount = glMountRef.current;
    if (!mount) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(mount.clientWidth, Math.max(mount.clientHeight, 1));
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uRes: {
        value: new THREE.Vector2(
          mount.clientWidth * dpr,
          Math.max(mount.clientHeight, 1) * dpr
        ),
      },
      uTime: { value: 0 },
    };

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: HORIZON_VERTEX,
      fragmentShader: HORIZON_FRAGMENT,
      uniforms,
    });
    scene.add(new THREE.Mesh(geo, mat));

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = Math.max(mount.clientHeight, 1);
      const r = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(r);
      renderer.setSize(w, h);
      uniforms.uRes.value.set(w * r, h * r);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const loop = () => {
      uniforms.uTime.value = prefersReduced ? 0 : clock.getElapsedTime();
      renderer.render(scene, camera);
      if (!prefersReduced) rafId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div id="github" className="world-volt">
      <div ref={wipeTrackRef} className="volt-pinned-track">
        <div className="volt-pinned-stage">
          <div className="volt-bars-seamless" aria-hidden="true">
            {BAR_STAGGERS.map((_, i) => (
              <div
                key={i}
                ref={(el) => {
                  barRefs.current[i] = el;
                }}
                className="volt-bar-seamless"
                style={{ transform: 'scaleY(0)' }}
              />
            ))}
          </div>

          <div ref={invertTitleRef} className="volt-invert-statement">
            <span className="volt-invert-kicker">TORON // MUTUALISATION NATIVE</span>
            <p className="volt-invert-text">PROUVEZ UNE FOIS. COUVREZ TOUT.</p>
          </div>
        </div>
      </div>

      <footer className="act-volt-finale" data-nav-land="true">
        <div ref={glMountRef} className="finale-webgl-mount" aria-hidden="true" />

        <div className="finale-inner">
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', marginBottom: '1rem' }}>
              05 / CODE SOURCE · XOUDEV / TORON
            </div>
            <h2 className="finale-dot-headline">TISSER LA CONFORMITÉ.</h2>
          </div>

          <div className="finale-footer-row">
            <div>
              <p
                style={{
                  margin: '0 0 1.35rem',
                  maxWidth: '52ch',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1rem',
                }}
              >
                Déployez Toron sur votre infrastructure avec ./install.sh (Docker Compose avec
                profil IA Ollama qwen2.5:3b, Podman ou Kubernetes / k3s), synchronisez votre CMDB
                et connectez Jira, GitHub Issues, Linear, SSO OIDC, Slack, Teams ou Mattermost.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  href="https://github.com/xoudev/Toron"
                  target="_blank"
                  rel="noreferrer"
                  className="finale-btn"
                >
                  Ouvrir xoudev/Toron sur GitHub
                </a>
                <a
                  href="#ouverture"
                  className="finale-btn"
                  style={{
                    background: 'transparent',
                    color: 'var(--volt-ink)',
                    border: '1px solid var(--volt-ink)',
                  }}
                >
                  Remonter à l'ouverture
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <strong>STACK &amp; INVARIANTS TORON</strong>
              <span>Tori IA locale (Ollama qwen2.5:3b + RAG RBAC) · Sync CMDB &amp; IaC (GitHub, Entra, GLPI, K8s)</span>
              <span>Document Studio v2 (A4, Slash /, PDF vectoriel IBM Plex &amp; DOCX 1:1) · ClamAV fail-closed</span>
              <span>Workflows QUAND -&gt; SI -&gt; ALORS · Jira / GitHub / Linear · EU AI Act · UAR SHA-256 · PostgreSQL RLS</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
