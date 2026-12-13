import { useEffect, useState } from 'react';
import { ToronStratesMark } from './ToronMarks';

export function BootSequence() {
  const [phase, setPhase] = useState<'counting' | 'splitting' | 'done'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'counting';
  });
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (phase === 'done') return;

    const start = performance.now();
    const duration = 560;
    let rafId = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setPhase('splitting');
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (phase !== 'splitting') return;
    const timer = window.setTimeout(() => setPhase('done'), 540);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`boot-curtain ${phase === 'splitting' ? 'is-splitting' : ''}`}
      aria-hidden="true"
    >
      <div className="boot-half boot-top" />
      <div className="boot-half boot-bottom" />
      <div className="boot-center">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', color: '#f2f1ec' }}>
          <ToronStratesMark size={22} threadColor="#D8FF3E" />
          <span className="boot-label">TORON // SOCLE GRC</span>
        </div>
        <span className="boot-counter">{String(pct).padStart(3, '0')}</span>
        <div className="boot-bar-track">
          <div className="boot-bar-fill" style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
      </div>
    </div>
  );
}
