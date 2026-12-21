import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const COL_STAGGERS = [0.0, 0.16, 0.06, 0.24, 0.1, 0.2, 0.04];

const MARQUEE_ITEMS = [
  'ISO/IEC 27001:2022',
  'TORI · IA LOCALE QWEN2.5:3B & RAG',
  'DOCUMENT STUDIO V2 · A4 · PDF VECTORIEL & DOCX 1:1',
  'SYNC CMDB · GITHUB · GITLAB · ENTRA ID · GLPI · IAC',
  'WORKFLOWS VISUELS QUAND -> SI -> ALORS',
  'TICKETING JIRA · GITHUB ISSUES · LINEAR',
  'CLAMAV FAIL-CLOSED · PREUVES SHA-256',
  'EU AI ACT 2024/1689 · ISO/IEC 42001',
  'REVUES D’ACCÈS UAR · SHA-256',
  'NIS 2 · RECYF V2.5',
  'DORA',
  'SECNUMCLOUD 3.2',
  'RGPD · AIPD & DSAR 30J',
  'SOC 2 · HDS V2',
  'ISO 9001 · 22301 · 27701',
  'EBIOS RM GUIDÉ',
  'VULNÉRABILITÉS & SLA CVSS',
  'PACK AUDIT ZIP SHA-256',
  'API REST V1 · WEBHOOKS HMAC',
  'SSO OIDC · S3 / MINIO',
  'DOCKER · PODMAN · KUBERNETES',
];

const SOVEREIGN_DIFFERENTIATORS = [
  {
    code: '01 / IA LOCALE & RAG SOUVERAIN',
    title: 'Tori : assistant IA local sur Ollama qwen2.5:3b',
    spec: 'QWEN2.5:3B · LLAMA · MISTRAL · 0 % CLOUD',
    body: "Interroge vos politiques, risques, actions en retard, actifs et la documentation Toron directement sur votre infrastructure via Ollama local (qwen2.5:3b par défaut). Zéro exfiltration cloud, filtrage RBAC/ACL avant indexation et citations cliquables.",
    featured: true,
  },
  {
    code: '02 / DÉCOUVERTE AUTO & SYNC CMDB',
    title: 'Inventaire d’actifs SI synchronisé en continu',
    spec: 'GITHUB · GITLAB · ENTRA ID · GLPI · DOCKER / K8S / TERRAFORM',
    body: "Connectez GitHub, GitLab, Microsoft Entra ID, Cloudflare, GLPI / iTop / NetBox / ServiceNow ou importez vos manifestes Docker Compose, Kubernetes et Terraform State (plus scan CT logs sans secret) avec déduplication et cotation DICP automatique.",
    featured: false,
  },
  {
    code: '03 / WORKFLOWS VISUELS QUAND -> SI -> ALORS',
    title: 'Studio d’automatisation GRC multi-étapes & Dry-run',
    spec: '8 DÉCLENCHEURS · CONDITIONS SI · 7 BLUEPRINTS · SLACK / TEAMS',
    body: "Construisez visuellement vos chaînes QUAND -> SI -> ALORS façon Jira Automation / Power Automate : filtrez par CVSS, tier ou privilège, simulez en dry-run puis enchaînez Action P1, Ticket Jira, notification RSSI et alerte Slack, Teams ou Mattermost.",
    featured: false,
  },
  {
    code: '04 / TICKETING NATIF · EU AI ACT · UAR',
    title: 'Jira / GitHub / Linear, EU AI Act & Revues UAR SHA-256',
    spec: 'JIRA CLOUD/SERVER · GITHUB ISSUES · LINEAR · UE 2024/1689 · A.5.18',
    body: "Créez et synchronisez vos tickets Jira, GitHub Issues ou Linear en 1 clic depuis le Plan d’action et les Workflows. Pilotez en parallèle votre registre EU AI Act (2024/1689 & ISO 42001) et vos campagnes UAR scellées SHA-256 au coffre.",
    featured: false,
  },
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
                <p className="slab-dot-metric">1 -&gt; 10 NORMES</p>
              </div>
              <p className="slab-desc">
                468 exigences structurées prêtes à l&apos;emploi : ISO 27001, NIS 2 / ReCyF, DORA,
                SecNumCloud 3.2, RGPD (Registre, AIPD, DSAR 30 j), SOC 2, HDS, ISO 9001, 22301 et
                27701. Zéro ressaisie entre audits.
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
                Chronologie NIS 2, EBIOS RM, suivi des pentests &amp; vulnérabilités (SLA CVSS),
                Document Studio v2 (éditeur A4, menu Slash /, Callouts, exports PDF vectoriel IBM
                Plex &amp; Word .docx 1:1), approbation §7.5 et Pack d&apos;audit ZIP scellé SHA-256.
              </p>
            </article>
          </div>

          <div className="alabaster-diff-section">
            <div className="alabaster-diff-head">
              <div>
                <div className="alabaster-kicker" style={{ marginBottom: '0.5rem' }}>
                  NOUVELLE SUITE SOUVERAINE · ZÉRO CLOUD EXTERNE
                </div>
                <h3 className="alabaster-diff-heading">
                  IA locale qwen2.5:3b, sync CMDB &amp; IaC, workflows visuels et ticketing Jira natifs.
                </h3>
              </div>
              <span className="alabaster-diff-badge">4 MODULES INTÉGRÉS AU SOCLE RLS</span>
            </div>

            <div className="alabaster-diff-grid">
              {SOVEREIGN_DIFFERENTIATORS.map((card) => (
                <article
                  key={card.code}
                  className={`alabaster-diff-card ${card.featured ? 'is-featured' : ''}`}
                >
                  <div>
                    <div className="alabaster-diff-code">{card.code}</div>
                    <h4 className="alabaster-diff-title">{card.title}</h4>
                  </div>
                  <p className="alabaster-diff-body">{card.body}</p>
                  <div className="alabaster-diff-spec">{card.spec}</div>
                </article>
              ))}
            </div>
          </div>

          <div className="alabaster-wide-band">
            <div>
              <div className="alabaster-kicker" style={{ marginBottom: '0.45rem' }}>
                SOUVERAINETÉ &amp; SECURITY BY DESIGN
              </div>
              <strong style={{ fontSize: '1.15rem', fontWeight: 500 }}>
                Auto-hébergé en un script (./install.sh, ./upgrade.sh et profil Docker --profile ai
                pour Ollama local), SSO OIDC (Entra ID, Keycloak, Okta), scan antivirus ClamAV
                fail-closed sur les preuves, API REST v1, Webhooks HMAC-SHA256, stockage S3/MinIO
                et isolation PostgreSQL RLS stricte.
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
