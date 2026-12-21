import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATEMENTS = [
  {
    code: '01',
    solid: 'LES AUDITS',
    outline: 'SE DUPLIQUENT',
    sub: 'ISO 27001, NIS 2 / ReCyF, DORA, SecNumCloud, SOC 2, RGPD et HDS demandent les mêmes preuves dans autant de tableurs éclatés.',
  },
  {
    code: '02',
    solid: 'PROUVEZ',
    outline: 'UNE FOIS',
    sub: 'Un contrôle, une preuve, une politique approuvée ou une vulnérabilité corrigée couvre nativement vos 10 référentiels et alimente votre calendrier SMSI.',
  },
  {
    code: '03',
    solid: 'SCELLÉ',
    outline: 'PAR PREUVE',
    sub: "IA locale Tori (Ollama qwen2.5:3b + RAG RBAC), découverte auto & sync CMDB (GitHub, Entra ID, GLPI, Docker/K8s/Terraform), workflows visuels QUAND -> SI -> ALORS, ticketing Jira / GitHub / Linear et preuves SHA-256.",
  },
];

export function ExpositionChamber() {
  const trackRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const velocityRef = useRef(0);
  const progressRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = Array.from({ length: 48 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 37) % 100) / 100,
      z: 0.35 + ((i * 19) % 65) / 100,
    }));

    let rafId = 0;

    const render = (tMs: number) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(1, Math.round(rect.width * dpr));
      const ch = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width;
      const h = rect.height;
      const t = prefersReduced ? 0 : tMs * 0.0005;
      const vel = velocityRef.current;
      velocityRef.current *= 0.9;
      const p = progressRef.current;

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(242, 241, 236, 0.045)';
      ctx.lineWidth = 1;
      const midX = w * 0.5;
      const midY = h * 0.5;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(w, midY);
      ctx.moveTo(midX, 0);
      ctx.lineTo(midX, h);
      ctx.stroke();

      for (const n of nodes) {
        const px = ((n.x + Math.sin(t + n.y * 5) * 0.015) % 1) * w;
        const py = ((((n.y - p * n.z * 0.65) % 1) + 1) % 1) * h;
        const streak = Math.min(42, Math.abs(vel) * 0.025 * n.z + 2);
        ctx.fillStyle =
          n.z > 0.78 ? 'rgba(216, 255, 62, 0.45)' : 'rgba(242, 241, 236, 0.16)';
        ctx.fillRect(px, py - streak * 0.5, 1.5, streak);
      }

      ctx.restore();
      if (!prefersReduced) rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      slideRefs.current.forEach((el, idx) => {
        if (!el) return;
        el.style.opacity = idx === 0 ? '1' : '0';
      });
      return;
    }

    const st = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        progressRef.current = p;
        velocityRef.current = self.getVelocity();

        const idx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
        setActiveIdx(idx);

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleY(${Math.max(0.06, p)})`;
        }

        if (frameRef.current) {
          const entryScale = 0.9 + Math.min(1, p * 6.5) * 0.1;
          const exitScale = p > 0.88 ? 1 - ((p - 0.88) / 0.12) * 0.08 : 1;
          frameRef.current.style.transform = `scale(${entryScale * exitScale})`;
        }

        if (glowRef.current) {
          const offsetX = Math.sin(p * Math.PI * 2.2) * 110;
          const offsetY = (p - 0.5) * 90;
          glowRef.current.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${
            1 + Math.sin(p * Math.PI) * 0.25
          })`;
        }

        slideRefs.current.forEach((el, i) => {
          if (!el) return;
          const segStart = i / STATEMENTS.length;
          const segMid = (i + 0.5) / STATEMENTS.length;
          const segEnd = (i + 1) / STATEMENTS.length;

          let opacity = 0;
          let y = 38;
          let scale = 0.92;
          let blur = 8;

          if (p >= segStart && p <= segEnd) {
            const distFromMid = Math.abs(p - segMid) / (0.5 / STATEMENTS.length);
            opacity = Math.max(0, 1 - Math.pow(distFromMid, 2.0));
            y = (p - segMid) * -120;
            scale = 1 - distFromMid * 0.08;
            blur = Math.pow(distFromMid, 1.8) * 7;
          } else if (i === 0 && p < segStart) {
            opacity = 1;
            y = 0;
            scale = 1;
            blur = 0;
          } else if (i === STATEMENTS.length - 1 && p > segMid) {
            opacity = 1;
            y = 0;
            scale = 1;
            blur = 0;
          }

          el.style.opacity = String(opacity);
          el.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
          el.style.filter = blur > 0.35 ? `blur(${blur.toFixed(1)}px)` : 'none';
        });
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section
      id="exposition"
      ref={trackRef}
      className="act-chamber-track"
      aria-label="Constat et promesse Toron"
    >
      <div className="chamber-sticky">
        <canvas ref={canvasRef} className="chamber-bg-canvas" aria-hidden="true" />
        <div ref={glowRef} className="chamber-ambient-glow" aria-hidden="true" />

        <span className="drift-note" style={{ top: '14%', left: '6%' }} aria-hidden="true">
          ISO/IEC 27001 // A.5.18 &amp; A.8.24
        </span>
        <span className="drift-note" style={{ top: '20%', right: '7%' }} aria-hidden="true">
          OLLAMA // TORI QWEN2.5:3B RAG
        </span>
        <span className="drift-note" style={{ bottom: '20%', left: '7%' }} aria-hidden="true">
          EU AI ACT // 2024/1689 &amp; ISO 42001
        </span>
        <span className="drift-note" style={{ bottom: '16%', right: '6%' }} aria-hidden="true">
          POSTGRESQL RLS // SHA-256 SEALED
        </span>

        <div ref={frameRef} className="viewfinder-frame">
          <span className="vf-cross vf-tl" aria-hidden="true">+</span>
          <span className="vf-cross vf-tr" aria-hidden="true">+</span>
          <span className="vf-cross vf-bl" aria-hidden="true">+</span>
          <span className="vf-cross vf-br" aria-hidden="true">+</span>

          <div className="vf-progress-rail" aria-hidden="true">
            <div ref={progressBarRef} className="vf-progress-fill" />
          </div>

          {STATEMENTS.map((item, idx) => (
            <div
              key={item.solid}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className="chamber-statement"
              style={{ opacity: idx === 0 ? 1 : 0 }}
              aria-hidden={activeIdx !== idx}
            >
              <span className="chamber-eyebrow">CONSTAT {item.code} / 03</span>
              <h2 className="chamber-dot-title">
                <span>{item.solid}</span>
                <span className="dot-outline">{item.outline}</span>
              </h2>
              <p className="chamber-sub">{item.sub}</p>
            </div>
          ))}

          <div className="chamber-step-dots" aria-live="polite">
            {STATEMENTS.map((s, i) => (
              <span
                key={s.code}
                className={`chamber-pip ${i === activeIdx ? 'is-active' : ''}`}
              >
                {s.code}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
