import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AlabasterCurtain } from './components/AlabasterCurtain';
import { BootSequence } from './components/BootSequence';
import { ExpositionChamber } from './components/ExpositionChamber';
import { HeroShaderStage } from './components/HeroShaderStage';
import { OpticalCursor } from './components/OpticalCursor';
import { CHAPTERS, ParoiChrome } from './components/ParoiChrome';
import { ToronFinaleWebGL } from './components/ToronFinaleWebGL';
import { ToronStratesMark } from './components/ToronMarks';
import { ToronProductShowcase } from './components/ToronProductShowcase';
import { ToronProofStage } from './components/ToronProofStage';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeChapterId, setActiveChapterId] = useState(CHAPTERS[0].id);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [railOpen, setRailOpen] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);
  const heroFrameRef = useRef<HTMLDivElement>(null);
  const heroTrackRef = useRef<HTMLElement>(null);

  const navigateTo = useCallback((id: string) => {
    const container = document.getElementById(id);
    if (!container) return;
    const anchor = container.querySelector<HTMLElement>('[data-nav-land="true"]') ?? container;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(anchor, {
        duration: 1.4,
        offset: -42,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      anchor.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tickFn: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      const lenis = new Lenis({
        duration: 1.18,
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      tickFn = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickFn);
      gsap.ticker.lagSmoothing(0);
    }

    let heroSt: ScrollTrigger | null = null;
    if (!prefersReduced && heroTrackRef.current && heroFrameRef.current) {
      const frame = heroFrameRef.current;
      heroSt = ScrollTrigger.create({
        trigger: heroTrackRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          frame.style.transform = `scale(${1 - p * 0.12})`;
          frame.style.borderRadius = `${p * 28}px`;
          frame.style.opacity = String(1 - Math.pow(p, 1.8) * 0.72);
        },
      });
    }

    const onScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const p = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
      setScrollProgress(p);

      let current = CHAPTERS[0].id;
      const mid = window.innerHeight * 0.42;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= mid) current = ch.id;
        }
      }
      setActiveChapterId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      heroSt?.kill();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (tickFn) gsap.ticker.remove(tickFn);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <>
      <a href="#ouverture" className="skip-link">
        Aller au contenu principal
      </a>

      <BootSequence />
      <OpticalCursor />

      <ParoiChrome
        activeChapterId={activeChapterId}
        scrollProgress={scrollProgress}
        scrollY={scrollY}
        railOpen={railOpen}
        onToggleRail={() => setRailOpen((v) => !v)}
        onNavigate={navigateTo}
      />

      <main className={`page-shell ${railOpen ? 'has-rail' : ''}`}>
        {/* ACT 00: FULLSCREEN WEBGL OPTICAL FLUTE HERO FOR TORON */}
        <section
          id="ouverture"
          ref={heroTrackRef}
          className="act-hero-outer"
          aria-labelledby="toron-hero-h1"
        >
          <div ref={heroFrameRef} className="act-hero">
            <HeroShaderStage />
            <div className="hero-vignette" aria-hidden="true" />

            <div className="hero-overlay-grid">
              <div>
                <div className="toron-hero-brand">
                  <ToronStratesMark size={22} threadColor="#D8FF3E" />
                  <span>TORON · CONFORMITÉ GRC</span>
                </div>
                <h1 id="toron-hero-h1" className="hero-h1">
                  <span>La conformité qui se tisse.</span>
                  <span className="hero-line-bone">Pas celle qui se duplique.</span>
                </h1>
              </div>

              <div className="hero-right-copy">
                <p>
                  Toron unifie 10 référentiels (ISO/IEC 27001:2022, NIS 2 / ReCyF, DORA, SecNumCloud,
                  RGPD, SOC 2, HDS, ISO 9001/22301/27701) avec l&apos;assistant IA local Tori
                  (Ollama qwen2.5:3b + RAG), Document Studio v2 (éditeur A4, menu Slash / et exports
                  PDF vectoriel IBM Plex &amp; DOCX 1:1), la sync CMDB &amp; IaC, les workflows
                  visuels QUAND -&gt; SI -&gt; ALORS, Jira / GitHub / Linear et ClamAV fail-closed.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
                  <a
                    href="#demo"
                    className="split-cta"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('demo');
                    }}
                  >
                    <span className="split-cta-icon" aria-hidden="true">
                      +
                    </span>
                    <span className="split-cta-label">Tester la démo</span>
                  </a>
                  <a
                    href="https://github.com/xoudev/Toron"
                    target="_blank"
                    rel="noreferrer"
                    className="split-cta-ghost"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-bottom-cue">
              <span>10 RÉFÉRENTIELS · TORI IA (QWEN2.5:3B) · STUDIO V2 A4 PDF/DOCX · SYNC CMDB &amp; IAC · WORKFLOWS · CLAMAV FAIL-CLOSED</span>
              <span>DÉFILER POUR EXPLORER</span>
            </div>
          </div>
        </section>

        {/* ACT 01: PINNED 330vh VELOCITY-REACTIVE KINETIC VIEWFINDER CHAMBER */}
        <ExpositionChamber />

        {/* ACT 02: PINNED 165vh 7-COLUMN CURTAIN WIPE -> ALABASTER WORLD -> Z-DEPTH SINK */}
        <AlabasterCurtain />

        {/* ACT 03: UNCLIPPED FULL-FRAME LIVE TORON PRODUCT SHOWCASE */}
        <ToronProductShowcase />

        {/* ACT 04: PINNED 145vh 12-BLADE OPTICAL SHUTTER -> LIVE TORON PRODUCT SIMULATOR */}
        <ToronProofStage />

        {/* ACT 05: PINNED 155vh SEAMLESS 9-BAR VOLT FLOOD -> GLITCH-FREE WEBGL GLSL HORIZON FINALE */}
        <ToronFinaleWebGL />
      </main>
    </>
  );
}

export default App;
