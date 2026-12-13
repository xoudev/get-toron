import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const COL_STAGGERS = [0.0, 0.16, 0.06, 0.24, 0.1, 0.2, 0.04];

const MARQUEE_ITEMS = [
  'ISO/IEC 27001:2022',
  'NIS 2 · RECYF',
  'RGPD',
  'ISO 9001:2015',
  'EBIOS RM GUIDÉ',
  'CHRONOLOGIE 24H · 72H · J+30',
  'EXPORTS TYPST + SHA-256',
  'SOUVERAINETÉ UE',
  'ISOLATION POSTGRESQL RLS',
];

export function AlabasterCurtain() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const curtainTrackRef = useRef<HTMLDivElement>(null);
  const revealHeroRef = useRef<HTMLDivElement>(null);
  const stageBodyRef = useRef<HTMLElement>(null);
  const colRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const track = curtainTrackRef.current;
    const body = stageBodyRef.current;
    if (!track || !body) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      colRefs.current.forEach((col) => {
        if (col) col.style.transform = 'scaleY(0)';
      });
      return;
    }

    const stCurtain = ScrollTrigger.create({
      trigger: track,
      start: 'top 65%',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        colRefs.current.forEach((col, i) => {
          if (!col) return;
          const delay = COL_STAGGERS[i] ?? 0;
          const local = Math.min(1, Math.max(0, (p - delay) / (1 - delay)));
          const eased = 1 - Math.pow(1 - local, 2.2);
          col.style.transform = `scaleY(${1 - eased})`;
        });

        if (revealHeroRef.current) {
          const lift = (1 - Math.min(1, p * 1.25)) * 56;
          const scale = 0.94 + Math.min(1, p * 1.25) * 0.06;
          revealHeroRef.current.style.transform = `translate3d(0, ${lift}px, 0) scale(${scale})`;
        }
      },
    });

    const stSink = ScrollTrigger.create({
      trigger: body,
      start: 'bottom bottom',
      end: 'bottom top+=20%',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        body.style.transform = `scale(${1 - p * 0.065})`;
        body.style.opacity = String(1 - p * 0.45);
      },
    });

    return () => {
      stCurtain.kill();
      stSink.kill();
    };
  }, []);

  return (
    <div id="modele" ref={wrapRef} className="world-light">
      <div ref={curtainTrackRef} className="curtain-pinned-track">
        <div className="curtain-pinned-stage">
          <div ref={revealHeroRef} className="curtain-underneath-hero">
            <div className="alabaster-kicker">02 / LE MODÈLE TORON</div>
            <h2 className="alabaster-manifesto">
              Un socle unique. Plusieurs référentiels. Des preuves qui tiennent la route.
            </h2>
            <p className="alabaster-lead" style={{ marginBottom: 0 }}>
              Toron est une plateforme GRC française auto-hébergée, conçue pour les PME, ETI, RSSI
              et consultants. Elle transforme une même réalité opérationnelle (un contrôle, une
              preuve, une action) en plusieurs couvertures de conformité sans dupliquer le travail.
            </p>
          </div>

          <div className="curtain-7-cols" aria-hidden="true">
            {COL_STAGGERS.map((_, i) => (
              <div
                key={i}
                ref={(el) => {
                  colRefs.current[i] = el;
                }}
                className="curtain-col"
              />
            ))}
          </div>
        </div>
      </div>

      <section
        ref={stageBodyRef}
        data-nav-land="true"
        className="act-alabaster"
        aria-label="Principes clés de Toron"
      >
        <div className="alabaster-marquee" aria-hidden="true">
          <div className="alabaster-marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={idx} className="marquee-token">
                <span>{item}</span>
                <span className="marquee-sep">/</span>
              </span>
            ))}
          </div>
        </div>

        <div className="alabaster-inner">
          <div className="alabaster-triad">
            <article className="alabaster-slab">
              <div>
                <div className="alabaster-kicker" style={{ marginBottom: '0.75rem' }}>
                  MUTUALISATION NATIVE
                </div>
                <p className="slab-dot-metric">1 -&gt; 4 NORMES</p>
              </div>
              <p className="slab-desc">
                Une preuve bien rangée sert simultanément ISO/IEC 27001:2022, NIS 2 / ReCyF, RGPD
                et ISO 9001:2015. Import Excel et CSV d'abord, zéro ressaisie entre audits.
              </p>
            </article>

            <article className="alabaster-slab is-inverted">
              <div>
                <div
                  className="alabaster-kicker"
                  style={{ color: 'var(--dark-muted)', marginBottom: '0.75rem' }}
                >
                  CONFORMITÉ OPÉRATIONNELLE
                </div>
                <p className="slab-dot-metric">24H · 72H · J+30</p>
              </div>
              <p className="slab-desc">
                Chronologie NIS 2 calculée automatiquement, analyse EBIOS RM guidée et livrables
                PDF Typst scellés par empreinte SHA-256 vérifiable publiquement.
              </p>
            </article>
          </div>

          <div className="alabaster-wide-band">
            <div>
              <div className="alabaster-kicker" style={{ marginBottom: '0.45rem' }}>
                SOUVERAINETÉ &amp; SECURITY BY DESIGN
              </div>
              <strong style={{ fontSize: '1.15rem', fontWeight: 500 }}>
                Déploiement auto-hébergé (on-premise ou cloud privé), relais SMTP d'entreprise,
                isolation PostgreSQL RLS stricte (sans BYPASSRLS) et journal d'audit append-only.
              </strong>
            </div>
            <a
              href="#demo"
              className="finale-btn"
              style={{ background: 'var(--light-ink)', color: 'var(--light-surface)' }}
            >
              Tester la démo interactive
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
