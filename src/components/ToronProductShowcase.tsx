import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ToronStratesMark } from './ToronMarks';
import '../styles/showcase.css';

gsap.registerPlugin(ScrollTrigger);

interface BeatMeta {
  id: string;
  num: string;
  label: string;
  kicker: string;
  title: string;
  body: string;
  route: string;
}

const BEATS: BeatMeta[] = [
  {
    id: 'cockpit',
    num: '01',
    label: 'Cockpit & Tori IA',
    kicker: '01 / POSTURE EN TEMPS RÉEL & IA LOCALE',
    title: 'Un cockpit souverain. Augmenté par Tori en local.',
    body: "Jauge sur 10 référentiels, assistant IA local Tori sur Ollama (qwen2.5:3b + RAG RBAC, citations cliquables, zéro cloud), découverte auto CMDB, analytique 12 mois multi-entités et bilingue FR/EN en mode sombre Nocturnal Ink ou clair Alabaster.",
    route: 'toron.app / t / meridiane-logistics',
  },
  {
    id: 'ebios',
    num: '02',
    label: 'EBIOS RM',
    kicker: '02 / ATELIERS ANSSI & KILL CHAIN',
    title: 'De la menace MITRE ATT&CK au risque coté.',
    body: "Chaque scénario opérationnel s'articule en 4 phases (Connaître, Rentrer, Trouver, Exploiter) : la vraisemblance se calcule automatiquement avant le versement au registre.",
    route: 'toron.app / t / meridiane-logistics / ebios',
  },
  {
    id: 'mutualisation',
    num: '03',
    label: 'Mutualisation',
    kicker: '03 / CROSS-MAPPING NATIF',
    title: 'Prouvez une fois.',
    body: "Un contrôle interne, une politique rédigée dans Document Studio v2 (§7.5, exports PDF vectoriel IBM Plex & DOCX 1:1) ou une preuve vérifiée par ClamAV fail-closed irrigue simultanément ISO 27001, NIS 2 / ReCyF, DORA, SecNumCloud, RGPD, SOC 2, HDS et ISO 9001.",
    route: 'toron.app / t / meridiane-logistics / referentiels',
  },
  {
    id: 'nis2',
    num: '04',
    label: 'Workflows & Ticketing',
    kicker: '04 / WORKFLOWS VISUELS & TICKETING NATIF',
    title: 'QUAND -> SI -> ALORS : de la dérive au ticket Jira.',
    body: "Chronologie NIS 2 (24 h / 72 h / J+30), studio visuel QUAND -> SI -> ALORS avec simulation dry-run, création 1-clic et sync Jira / GitHub Issues / Linear, alertes Slack / Teams / Mattermost, revues UAR SHA-256 et Pack d'audit ZIP.",
    route: 'toron.app / t / meridiane-logistics / automatisations',
  },
];

interface MicroFramework {
  id: string;
  label: string;
  metricLabel: string;
  metricValue: string;
  sub: string;
  backdrop: string;
  backdropAlt: string;
}

const MICRO_FRAMEWORKS: MicroFramework[] = [
  {
    id: 'tori-ai',
    label: 'Tori IA (RAG)',
    metricLabel: 'Ollama qwen2.5:3b',
    metricValue: '0 % Cloud',
    sub: 'Assistant IA local qwen2.5:3b / Llama / Mistral · RAG souverain filtré par RBAC & ACL · profil organisation + actions en retard · repli extractif sans GPU',
    backdrop: '/toron/dashboard-dark.png',
    backdropAlt: 'Assistant IA local Tori et tableau de bord souverain dans Toron',
  },
  {
    id: 'cmdb-sync',
    label: 'Sync CMDB & IaC',
    metricLabel: '7 connecteurs',
    metricValue: 'Auto-DICP',
    sub: 'Découverte auto d’actifs SI : GitHub, GitLab, Entra ID, Cloudflare, GLPI / iTop / NetBox / ServiceNow, Docker Compose, Kubernetes, Terraform & CT logs (0 secret)',
    backdrop: '/toron/connecteurs-dark.png',
    backdropAlt: 'Découverte automatique des actifs SI et synchronisation CMDB dans Toron',
  },
  {
    id: 'workflows',
    label: 'Workflows & Jira',
    metricLabel: 'QUAND -> SI -> ALORS',
    metricValue: 'Jira · Linear',
    sub: 'Éditeur visuel multi-étapes (8 déclencheurs, conditions SI, simulation dry-run, 7 blueprints) + création & sync bidirectionnelle Jira, GitHub Issues, Linear, Slack & Teams',
    backdrop: '/toron/risques-dark.png',
    backdropAlt: 'Studio visuel de workflows GRC et intégration Jira dans Toron',
  },
  {
    id: 'eu-ai-act',
    label: 'EU AI Act',
    metricLabel: 'UE 2024/1689',
    metricValue: 'ISO 42001',
    sub: 'Registre des systèmes IA avec qualification auto (Art. 5, Annexe III, Art. 50, GPAI), checklist obligations (Doc Annexe IV, FRIA) & liaisons RGPD / tiers',
    backdrop: '/toron/referentiels-dark.png',
    backdropAlt: 'Gouvernance IA EU AI Act et ISO/IEC 42001 dans Toron',
  },
  {
    id: 'uar',
    label: 'Revues UAR',
    metricLabel: 'A.5.18 · CC6.2',
    metricValue: 'SHA-256',
    sub: "Revues d'accès utilisateurs (AD, Cloud, Toron) : import 1-clic ou CSV, décisions Maintenir / Réduire / Révoquer, actions P1 & preuve scellée SHA-256",
    backdrop: '/toron/connecteurs-dark.png',
    backdropAlt: "Campagnes de revues d'accès utilisateurs scellées SHA-256 dans Toron",
  },
  {
    id: 'studio-v2',
    label: 'Studio v2 A4',
    metricLabel: 'PDF IBM Plex · DOCX',
    metricValue: 'Parité 1:1',
    sub: 'Document Studio v2 : éditeur A4 unifié avec menu Slash (/), Callouts, exports vectoriels PDF (polices IBM Plex embarquées) & Word .docx à parité 1-to-1 · 10 normes (468 exig.) & ClamAV fail-closed',
    backdrop: '/toron/studio-dark.png',
    backdropAlt: 'Document Studio v2 A4 unifié avec exports PDF vectoriel et DOCX dans Toron',
  },
];

const NIS2_FEED = [
  { time: '17/07 · 14:10', kind: 'DÉTECTION', text: 'Campagne de phishing ciblant la direction financière.', done: true },
  { time: '17/07 · 16:00', kind: 'QUALIFICATION', text: 'Incident important NIS 2 + violation RGPD qualifiés.', done: true },
  { time: '18/07 · 12:00', kind: 'ALERTE 24H ANSSI', text: 'Pré-alerte transmise dans les délais réglementaires.', done: true },
  { time: 'J+3 · 72H', kind: 'ANSSI + CNIL', text: 'Notification consolidée et suivi des mesures conservatoires.', done: false },
];

const TICK_COUNT = 28;

export function ToronProductShowcase() {
  const outerRef = useRef<HTMLElement>(null);
  const [beat, setBeat] = useState(0);
  const [progress, setProgress] = useState(0);
  const [cockpitTheme, setCockpitTheme] = useState<'dark' | 'light'>('dark');
  const [microIdx, setMicroIdx] = useState(0);
  const [microManual, setMicroManual] = useState(false);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const mqDesktop = window.matchMedia('(min-width: 60rem)');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!mqDesktop.matches || prefersReduced) return;

    const st = ScrollTrigger.create({
      trigger: outer,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.35,
      onUpdate: (self) => {
        const p = self.progress;
        setProgress(p);
        const nextBeat = p < 0.27 ? 0 : p < 0.55 ? 1 : p < 0.78 ? 2 : 3;
        setBeat(nextBeat);
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  // Scroll-scrubbed auto-cycle inside Beat 2 unless user clicked manually
  const autoMicroIdx = Math.min(
    MICRO_FRAMEWORKS.length - 1,
    Math.max(0, Math.floor(((progress - 0.55) / 0.23) * MICRO_FRAMEWORKS.length)),
  );
  const activeMicroIdx = microManual ? microIdx : beat === 2 ? autoMicroIdx : microIdx;
  const activeMicro = MICRO_FRAMEWORKS[activeMicroIdx] ?? MICRO_FRAMEWORKS[0];

  // Smooth Alabaster -> Nocturnal Ink takeover curve between p=0.20 and p=0.32
  const takeover = Math.min(1, Math.max(0, (progress - 0.19) / 0.13));
  // 3D perspective arrival flattens during Beat 0 (p=0 -> 0.18)
  const arrival = Math.min(1, Math.max(0, progress / 0.16));
  const tiltX = (1 - arrival) * 7.5;
  const tiltY = (1 - arrival) * -4.5;
  const stageScale = 0.94 + arrival * 0.06;

  const jumpToBeat = (index: number) => {
    setBeat(index);
    const outer = outerRef.current;
    if (!outer || !window.matchMedia('(min-width: 60rem)').matches) return;
    const targets = [0.06, 0.39, 0.65, 0.88];
    const scrollable = Math.max(1, outer.offsetHeight - window.innerHeight);
    const top = outer.offsetTop + scrollable * (targets[index] ?? 0);
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const currentBeat = BEATS[beat] ?? BEATS[0];

  return (
    <section
      id="modules"
      ref={outerRef}
      className={`aww-showcase ${takeover > 0.45 ? 'is-dark-stage' : ''}`}
      aria-labelledby="showcase-heading"
      style={{ '--takeover': takeover } as React.CSSProperties}
    >
      <div className="aww-showcase-sticky" data-nav-land="true">
        {/* Expanding dark takeover backdrop (Premotio 54% -> 61% light-to-black expansion) */}
        <div className="aww-takeover-bg" aria-hidden="true" />

        {/* Persistent top chrome bar */}
        <div className="aww-showcase-bar">
          <div className="aww-bar-left">
            <ToronStratesMark size={18} threadColor={takeover > 0.45 ? '#D8FF3E' : '#3E5900'} />
            <span className="aww-bar-kicker">PRODUIT RÉEL · TORON</span>
          </div>

          <div className="aww-bar-pills" role="tablist" aria-label="Séquences produit Toron">
            {BEATS.map((b, i) => (
              <button
                key={b.id}
                type="button"
                role="tab"
                aria-selected={beat === i}
                className={`aww-bar-pill ${beat === i ? 'is-active' : ''}`}
                onClick={() => jumpToBeat(i)}
              >
                <span className="aww-bar-num">{b.num}</span>
                <span>{b.label}</span>
              </button>
            ))}
          </div>

          <span className="aww-bar-route">{currentBeat.route}</span>
        </div>

        {/* DESKTOP CINEMA STAGE (4 Choreographed Beats) */}
        <div className="aww-stage-body">
          {/* BEAT 0: MATTE STAGE ON ALABASTER + VERTICAL KINETIC RULER */}
          <div className={`aww-beat aww-beat--cockpit ${beat === 0 ? 'is-active' : ''}`} aria-hidden={beat !== 0}>
            <div
              className="aww-matte-frame"
              style={{
                transform: `perspective(1500px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${stageScale})`,
              }}
            >
              <div className="aww-frame-chrome">
                <div className="aww-frame-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="aww-frame-url">app.toron.fr/t/meridiane-logistics</span>
                <div className="aww-theme-switch" role="group" aria-label="Thème de l'aperçu Toron">
                  <button
                    type="button"
                    aria-pressed={cockpitTheme === 'dark'}
                    onClick={() => setCockpitTheme('dark')}
                  >
                    Sombre
                  </button>
                  <button
                    type="button"
                    aria-pressed={cockpitTheme === 'light'}
                    onClick={() => setCockpitTheme('light')}
                  >
                    Alabaster
                  </button>
                </div>
              </div>
              <div className="aww-frame-media">
                <img
                  src={cockpitTheme === 'dark' ? '/toron/dashboard-dark.png' : '/toron/dashboard-light.png'}
                  alt={
                    cockpitTheme === 'dark'
                      ? 'Tableau de bord Toron en mode sombre Nocturnal Ink'
                      : 'Tableau de bord Toron en mode clair Alabaster'
                  }
                />
              </div>
            </div>

            <div className="aww-editorial-col">
              <div className="aww-editorial-copy">
                <p className="aww-kicker">{BEATS[0].kicker}</p>
                <h2 id="showcase-heading" className="aww-display">
                  {BEATS[0].title}
                </h2>
                <p className="aww-body">{BEATS[0].body}</p>
                <div className="aww-metric-row">
                  <div>
                    <strong>10+</strong>
                    <span>Référentiels &amp; EU AI Act</span>
                  </div>
                  <div>
                    <strong>Tori IA</strong>
                    <span>Ollama local &amp; RAG RBAC</span>
                  </div>
                  <div>
                    <strong>SHA-256</strong>
                    <span>Preuves UAR &amp; RLS strict</span>
                  </div>
                </div>
              </div>

              {/* Premotio-inspired vertical kinetic tick-mark ruler */}
              <div className="aww-ruler" aria-hidden="true">
                {Array.from({ length: TICK_COUNT }, (_, i) => {
                  const pos = i / (TICK_COUNT - 1);
                  const dist = Math.abs(pos - progress);
                  const proximity = Math.max(0, 1 - dist * 5.2);
                  return (
                    <span
                      key={i}
                      className="aww-ruler-tick"
                      style={{
                        width: `${10 + proximity * 22}px`,
                        opacity: 0.22 + proximity * 0.78,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* BEAT 1: FULL-BLEED OBSIDIAN CINEMA + REAL EBIOS RM KILL CHAIN + GHOST CURSOR */}
          <div className={`aww-beat aww-beat--ebios ${beat === 1 ? 'is-active' : ''}`} aria-hidden={beat !== 1}>
            <div className="aww-ebios-header">
              <div>
                <p className="aww-kicker is-volt">{BEATS[1].kicker}</p>
                <h3 className="aww-display is-compact">{BEATS[1].title}</h3>
              </div>
              <p className="aww-body is-right">{BEATS[1].body}</p>
            </div>

            <div className="aww-cinema-stage">
              <div className="aww-cinema-bezel">
                <img
                  src="/toron/ebios-dark.png"
                  alt="Ateliers EBIOS RM et kill chain MITRE ATT&CK dans Toron"
                />
                {/* Animated ghost cursor gliding over MITRE ATT&CK phases */}
                <div className="aww-ghost-cursor aww-ghost--ebios" aria-hidden="true">
                  <svg viewBox="0 0 18 18" width="14" height="14">
                    <path d="M2 2l5.2 13.5 2.1-4.8 4.8-2.1L2 2z" fill="#D8FF3E" stroke="#090B0E" strokeWidth="1.2" />
                  </svg>
                  <span>Camille Poirier · RSSI</span>
                </div>
                {/* Floating focus callout strip */}
                <div className="aww-focus-strip">
                  <span className="aww-focus-dot" />
                  <span className="aww-focus-code">T1591 → T1566 → T1078 → T1041</span>
                  <span className="aww-focus-sep">·</span>
                  <span>Vraisemblance V3 calculée</span>
                </div>
              </div>
            </div>
          </div>

          {/* BEAT 2: FOCUS VIA SUBTRACTION -> OVERSIZED TACTILE MICRO-UI (Premotio 64%) */}
          <div className={`aww-beat aww-beat--micro ${beat === 2 ? 'is-active' : ''}`} aria-hidden={beat !== 2}>
            <div className="aww-micro-backdrop" aria-hidden="true">
              <img src={activeMicro.backdrop} alt="" />
            </div>

            <div className="aww-micro-foreground">
              <p className="aww-kicker is-volt">{BEATS[2].kicker}</p>
              <h3 className="aww-micro-giant">
                Prouvez une fois<span className="aww-volt-dot">.</span>
                <br />
                Couvrez tout.
              </h3>

              <div className="aww-micro-controls">
                <div className="aww-oversized-segmented" role="tablist" aria-label="Explorer la couverture par référentiel">
                  {MICRO_FRAMEWORKS.map((fw, i) => (
                    <button
                      key={fw.id}
                      type="button"
                      role="tab"
                      aria-selected={activeMicroIdx === i}
                      className={`aww-seg-btn ${activeMicroIdx === i ? 'is-selected' : ''}`}
                      onClick={() => {
                        setMicroManual(true);
                        setMicroIdx(i);
                      }}
                    >
                      {fw.label}
                    </button>
                  ))}
                </div>

                <div className="aww-oversized-gauge" aria-live="polite">
                  <span className="aww-gauge-label">{activeMicro.metricLabel}</span>
                  <strong className="aww-gauge-val">{activeMicro.metricValue}</strong>
                </div>
              </div>

              <p className="aww-micro-sub">{activeMicro.sub}</p>
            </div>
          </div>

          {/* BEAT 3: TWO-CARD WORKFLOW CHOREOGRAPHY (Premotio 75% Pattern) */}
          <div className={`aww-beat aww-beat--workflow ${beat === 3 ? 'is-active' : ''}`} aria-hidden={beat !== 3}>
            <div className="aww-wf-left">
              <div>
                <p className="aww-kicker is-volt">{BEATS[3].kicker}</p>
                <h3 className="aww-wf-title">{BEATS[3].title}</h3>
                <p className="aww-body">{BEATS[3].body}</p>
              </div>

              <ol className="aww-wf-stream">
                {NIS2_FEED.map((item) => (
                  <li key={item.kind} className={item.done ? 'is-done' : 'is-live'}>
                    <span className="aww-wf-dot" aria-hidden="true" />
                    <div>
                      <div className="aww-wf-meta">
                        <span>{item.kind}</span>
                        <span>{item.time}</span>
                      </div>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="aww-wf-actions">
                <a
                  href="https://github.com/xoudev/Toron"
                  target="_blank"
                  rel="noreferrer"
                  className="aww-wf-btn"
                >
                  Explorer le dépôt Toron →
                </a>
              </div>
            </div>

            <div className="aww-wf-right">
              <div className="aww-wf-bezel">
                <img
                  src="/toron/incidents-dark.png"
                  alt="Chronologie réglementaire NIS 2 et journal immuable dans Toron"
                />
                <div className="aww-ghost-cursor aww-ghost--nis2" aria-hidden="true">
                  <svg viewBox="0 0 18 18" width="14" height="14">
                    <path d="M2 2l5.2 13.5 2.1-4.8 4.8-2.1L2 2z" fill="#D8FF3E" stroke="#090B0E" strokeWidth="1.2" />
                  </svg>
                  <span>Alerte 24 h · Transmise</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile stacked gallery (clean zero-overflow fallback under 60rem) */}
        <div className="aww-mobile-stack">
          <article className="aww-mob-card">
            <p className="aww-kicker is-volt">{BEATS[0].kicker}</p>
            <h3>{BEATS[0].title}</h3>
            <p>{BEATS[0].body}</p>
            <img src="/toron/dashboard-dark.png" alt="Tableau de bord Toron" />
          </article>
          <article className="aww-mob-card">
            <p className="aww-kicker is-volt">{BEATS[1].kicker}</p>
            <h3>{BEATS[1].title}</h3>
            <p>{BEATS[1].body}</p>
            <img src="/toron/ebios-dark.png" alt="Ateliers EBIOS RM dans Toron" />
          </article>
          <article className="aww-mob-card">
            <p className="aww-kicker is-volt">{BEATS[2].kicker}</p>
            <h3>{BEATS[2].title}</h3>
            <p>{BEATS[2].body}</p>
            <img src="/toron/referentiels-dark.png" alt="Catalogue des référentiels Toron" />
          </article>
          <article className="aww-mob-card">
            <p className="aww-kicker is-volt">{BEATS[3].kicker}</p>
            <h3>{BEATS[3].title}</h3>
            <p>{BEATS[3].body}</p>
            <img src="/toron/incidents-dark.png" alt="Chronologie NIS 2 dans Toron" />
          </article>
        </div>
      </div>
    </section>
  );
}
