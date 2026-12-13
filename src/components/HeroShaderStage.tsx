import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const HERO_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// Real-time vertical optical flute refraction + pointer lens + gentle CRT cadence
const HERO_FRAGMENT = `
  uniform sampler2D uTex;
  uniform vec2 uRes;
  uniform vec2 uImgRes;
  uniform vec2 uMouse;
  uniform float uTime;
  uniform float uScroll;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 res, vec2 imgRes) {
    float screenRatio = res.x / max(res.y, 1.0);
    float imgRatio = imgRes.x / max(imgRes.y, 1.0);
    vec2 s = vec2(1.0);
    if (screenRatio > imgRatio) {
      s.y = imgRatio / screenRatio;
    } else {
      s.x = screenRatio / imgRatio;
    }
    return (uv - 0.5) * s + 0.5;
  }

  void main() {
    vec2 uv = coverUv(vUv, uRes, uImgRes);

    // Subtle scroll zoom-out
    uv = (uv - 0.5) * (1.0 - uScroll * 0.08) + 0.5;

    // Fine vertical architectural glass flutes
    float fluteCount = 96.0;
    float flutePhase = fract(vUv.x * fluteCount) - 0.5;
    float mouseDist = length(vUv - uMouse);
    float lens = exp(-mouseDist * 4.5);

    vec2 refracted = uv;
    refracted.x += flutePhase * (0.0045 + lens * 0.012);
    refracted.y += sin(vUv.x * 16.0 + uTime * 0.6) * 0.002 * lens;

    // Subtle chromatic edge split near pointer only
    float split = 0.0018 + lens * 0.004;
    float r = texture2D(uTex, refracted + vec2(split, 0.0)).r;
    float g = texture2D(uTex, refracted).g;
    float b = texture2D(uTex, refracted - vec2(split, 0.0)).b;
    vec3 col = vec3(r, g, b);

    // Subtle vertical flute highlight + crisp architectural contrast
    float fluteLine = smoothstep(0.46, 0.5, abs(flutePhase));
    col += vec3(0.85, 1.0, 0.24) * fluteLine * (0.03 + lens * 0.06);
    col *= 1.12;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function HeroShaderStage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTex: { value: null as THREE.Texture | null },
      uRes: { value: new THREE.Vector2(container.clientWidth, Math.max(container.clientHeight, 1)) },
      uImgRes: { value: new THREE.Vector2(16, 9) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uTime: { value: 0 },
      uScroll: { value: 0 },
    };

    const loader = new THREE.TextureLoader();
    loader.load('/hero-architecture.jpg', (tex) => {
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      uniforms.uTex.value = tex;
      if (tex.image) {
        uniforms.uImgRes.value.set(tex.image.width || 16, tex.image.height || 9);
      }
      renderer.render(scene, camera);
    });

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: HERO_VERTEX,
      fragmentShader: HERO_FRAGMENT,
      uniforms,
    });
    const quad = new THREE.Mesh(geo, mat);
    scene.add(quad);

    const targetMouse = { x: 0.5, y: 0.5 };
    const onPointer = (e: PointerEvent) => {
      targetMouse.x = e.clientX / window.innerWidth;
      targetMouse.y = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h);
      uniforms.uRes.value.set(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const tick = () => {
      uniforms.uTime.value = prefersReduced ? 0 : clock.getElapsedTime();
      uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * 0.06;
      uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * 0.06;
      uniforms.uScroll.value = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1));
      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      uniforms.uTex.value?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="hero-webgl-bg" aria-hidden="true" />;
}
