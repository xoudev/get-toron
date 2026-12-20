import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ToronPoinconSeal } from './ToronMarks';

gsap.registerPlugin(ScrollTrigger);

type DemoTabId = 'mutualisation' | 'nis2' | 'sceau' | 'aiact';

const TABS: Array<{ id: DemoTabId; label: string }> = [
  { id: 'mutualisation', label: '01 · Mutualisation (1 -> 10 normes)' },
  { id: 'nis2', label: '02 · Chronologie NIS 2 (24h/72h/J+30)' },
  { id: 'sceau', label: '03 · Sceau SHA-256 & Poinçon' },
  { id: 'aiact', label: '04 · Qualification EU AI Act (2024/1689)' },
];

interface ControlMapping {
  id: string;
  name: string;
  evidence: string;
  iso27001?: string;
  nis2?: string;
  rgpd?: string;
  iso9001?: string;
}

const TORON_CONTROLS: ControlMapping[] = [
  {
    id: 'crypto',
    name: 'Chiffrement au repos & gestion des clés',
    evidence: 'Politique KMS + preuve de rotation annuelle',
    iso27001: 'A.8.24',
    nis2: 'Art. 21.2.h',
    rgpd: 'Art. 32.1.a',
  },
  {
    id: 'auth',
    name: 'MFA obligatoire, RBAC & revue d’accès UAR',
    evidence: 'Export IdP + campagne UAR trimestrielle scellée SHA-256',
    iso27001: 'A.5.18 · A.8.5',
    nis2: 'Art. 21.2.j',
    rgpd: 'Art. 32.1.b',
    iso9001: '7.1.3',
  },
  {
    id: 'logs',
    name: 'Journalisation append-only & rétention',
    evidence: 'Configuration audit_log immuable + contrôle mensuel',
    iso27001: 'A.8.15',
    nis2: 'Art. 21.2.b',
    rgpd: 'Art. 5.2',
    iso9001: '7.5.3',
  },
  {
    id: 'incident',
    name: "Procédure de gestion d'incident & astreinte",
    evidence: 'Runbook crise + exercice annuel horodaté',
    iso27001: 'A.5.24',
    nis2: 'Art. 23',
    rgpd: 'Art. 33',
    iso9001: '10.2',
  },
  {
    id: 'suppliers',
    name: 'Revue sécurité des sous-traitants critiques',
    evidence: 'Registre fournisseurs + clauses sécurité signées',
    iso27001: 'A.5.19',
    nis2: 'Art. 21.2.d',
    rgpd: 'Art. 28',
    iso9001: '8.4',
  },
];

/* ==========================================================================
   DEMO 01: LIVE MULTI-FRAMEWORK MUTUALIZATION
   ========================================================================== */
function MutualisationDemo() {
  const [proven, setProven] = useState<string[]>(['crypto', 'auth', 'logs']);

  const toggleControl = (id: string) => {
    setProven((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const frameworks = useMemo(() => {
    const specs: Array<{ key: 'iso27001' | 'nis2' | 'rgpd' | 'iso9001'; label: string }> = [
      { key: 'iso27001', label: 'ISO/IEC 27001:2022' },
      { key: 'nis2', label: 'NIS 2 / ReCyF' },
      { key: 'rgpd', label: 'RGPD' },
      { key: 'iso9001', label: 'ISO 9001:2015' },
    ];
    return specs.map((fw) => {
      const applicable = TORON_CONTROLS.filter((c) => Boolean(c[fw.key]));
      const covered = applicable.filter((c) => proven.includes(c.id));
      const clauses = covered.map((c) => c[fw.key]!).join(' · ');
      return {
        label: fw.label,
        coveredCount: covered.length,
        totalCount: applicable.length,
        ratio: applicable.length > 0 ? covered.length / applicable.length : 0,
        clauses,
      };
    });
  }, [proven]);

  return (
    <div>
      <div className="proof-toolbar">
        <button
          type="button"
          className="paroi-btn is-volt"
          onClick={() => setProven(TORON_CONTROLS.map((c) => c.id))}
        >
          Prouver les 5 contrôles
        </button>
        <button type="button" className="paroi-btn" onClick={() => setProven([])}>
          Tout réinitialiser
        </button>
      </div>

      <div className="proof-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <span className="alabaster-kicker" style={{ color: 'var(--dark-muted)', marginBottom: '0.2rem' }}>
            SOCLE DE CONTRÔLES TORON (CLIQUEZ POUR DÉPOSER UNE PREUVE)
          </span>
          {TORON_CONTROLS.map((ctrl) => {
            const active = proven.includes(ctrl.id);
            return (
              <button
                key={ctrl.id}
                type="button"
                className={`control-toggle-row ${active ? 'is-proven' : ''}`}
                aria-pressed={active}
                onClick={() => toggleControl(ctrl.id)}
              >
                <span className="control-check" aria-hidden="true">
                  {active ? '✓' : '+'}
                </span>
                <span className="control-main">
                  <strong>{ctrl.name}</strong>
                  <span className="control-ev">{ctrl.evidence}</span>
                </span>
                <span className="control-state">{active ? 'PROUVÉ' : 'À PROUVER'}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} aria-live="polite">
          <span className="alabaster-kicker" style={{ color: 'var(--dark-muted)', marginBottom: '0.2rem' }}>
            COUVERTURE MUTUALISÉE EN DIRECT ({proven.length} PREUVE{proven.length > 1 ? 'S' : ''})
          </span>

          {proven.length === 0 ? (
            <div className="paroi-status">
              <strong>Aucune preuve déposée</strong>
              <span>
                Activez au moins un contrôle à gauche pour observer la couverture automatique des
                clauses ISO 27001, NIS 2, RGPD et ISO 9001.
              </span>
              <div>
                <button
                  type="button"
                  className="paroi-btn"
                  onClick={() => setProven(['crypto', 'auth'])}
                >
                  Charger 2 preuves d'exemple
                </button>
              </div>
            </div>
          ) : (
            frameworks.map((fw) => (
              <div key={fw.label} className="compliance-meter">
                <div className="compliance-meter-head">
                  <span>{fw.label}</span>
                  <span>
                    {fw.coveredCount} / {fw.totalCount} CLAUSES
                  </span>
                </div>
                <div className="compliance-bar-track">
                  <div
                    className={`compliance-bar-fill ${fw.ratio === 1 ? 'is-full' : ''}`}
                    style={{
                      transform: `scaleX(${Math.max(0.03, fw.ratio)})`,
                      background: fw.ratio === 1 ? 'var(--verified)' : 'var(--volt)',
                    }}
                  />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--dark-muted)' }}>
                  {fw.clauses ? `Clauses couvertes : ${fw.clauses}` : 'Aucune clause couverte'}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   DEMO 02: LIVE NIS 2 TIMELINE CALCULATOR (24H / 72H / J+30)
   ========================================================================== */
function formatFrDate(date: Date): string {
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(date);
}

function toInputLocal(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}

function Nis2TimelineDemo() {
  const [detectedAt, setDetectedAt] = useState('2026-12-13T09:30');

  const computed = useMemo(() => {
    if (!detectedAt.trim()) return { state: 'empty' as const };
    const base = new Date(detectedAt);
    if (Number.isNaN(base.getTime())) {
      return { state: 'error' as const, msg: 'Date ou heure de détection invalide.' };
    }
    const h24 = new Date(base.getTime() + 24 * 3600 * 1000);
    const h72 = new Date(base.getTime() + 72 * 3600 * 1000);
    const d30 = new Date(base.getTime() + 30 * 24 * 3600 * 1000);
    return { state: 'ok' as const, base, h24, h72, d30 };
  }, [detectedAt]);

  return (
    <div>
      <div className="proof-toolbar">
        <button
          type="button"
          className="paroi-btn is-volt"
          onClick={() => setDetectedAt(toInputLocal(new Date()))}
        >
          Simuler une détection maintenant
        </button>
        <button type="button" className="paroi-btn" onClick={() => setDetectedAt('')}>
          Effacer la date
        </button>
      </div>

      <div className="proof-split">
        <div>
          <label
            htmlFor="nis2-dt"
            className="alabaster-kicker"
            style={{ color: 'var(--dark-muted)', display: 'block', marginBottom: '0.55rem' }}
          >
            HORODATAGE DE DÉTECTION D'UN INCIDENT SIGNIFICATIF (ART. 23 NIS 2)
          </label>
          <input
            id="nis2-dt"
            type="datetime-local"
            className="paroi-input"
            style={{ width: '100%', maxWidth: '24rem' }}
            value={detectedAt}
            onChange={(e) => setDetectedAt(e.target.value)}
          />
          <p style={{ color: 'var(--dark-muted)', fontSize: '0.9rem', marginTop: '0.9rem' }}>
            Toron calcule automatiquement les trois échéances légales de notification auprès de
            l'autorité nationale (ANSSI / CSIRT) et alimente le journal d'audit append-only.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} aria-live="polite">
          {computed.state === 'empty' && (
            <div className="paroi-status">
              <strong>Aucune date de détection renseignée</strong>
              <span>Sélectionnez un horodatage pour calculer les échéances NIS 2.</span>
              <div>
                <button
                  type="button"
                  className="paroi-btn"
                  onClick={() => setDetectedAt('2026-12-13T09:30')}
                >
                  Restaurer un horodatage d'exemple
                </button>
              </div>
            </div>
          )}

          {computed.state === 'error' && (
            <div className="paroi-status is-fault" role="alert">
              <strong>Horodatage non reconnu</strong>
              <span>{computed.msg}</span>
            </div>
          )}

          {computed.state === 'ok' && (
            <>
              <div className="paroi-status is-fault">
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--volt)' }}>
                  JALON 01 · +24 HEURES (ALERTE PRÉCOCE)
                </span>
                <strong>{formatFrDate(computed.h24)}</strong>
                <span style={{ color: 'var(--dark-muted)', fontSize: '0.86rem' }}>
                  Signaler l'incident et indiquer si un acte malveillant ou un impact transfrontalier est suspecté.
                </span>
              </div>
              <div className="paroi-status">
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--volt)' }}>
                  JALON 02 · +72 HEURES (NOTIFICATION D'INCIDENT)
                </span>
                <strong>{formatFrDate(computed.h72)}</strong>
                <span style={{ color: 'var(--dark-muted)', fontSize: '0.86rem' }}>
                  Évaluation initiale de la gravité, de l'impact et des indicateurs de compromission (IoC).
                </span>
              </div>
              <div className="paroi-status is-safe">
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--verified)' }}>
                  JALON 03 · J+30 (RAPPORT FINAL)
                </span>
                <strong>{formatFrDate(computed.d30)}</strong>
                <span style={{ color: 'var(--dark-muted)', fontSize: '0.86rem' }}>
                  Cause racine, mesures d'atténuation appliquées et livrable PDF Typst scellé.
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   DEMO 03: REAL WEBCRYPTO SHA-256 SEAL VERIFIER WITH OFFICIAL TORON POINÇON
   ========================================================================== */
const ORIGINAL_SOA_DOC = `TORON · DÉCLARATION D'APPLICABILITÉ (SoA)
Tenant : Meridiane Logistics (148 salariés · 3 sites · SMSI + QMS)
Référentiels : ISO/IEC 27001:2022 · NIS 2 / ReCyF · RGPD
Moteur d'export : Typst PDF déterministe
Contrôles applicables : A.5.19, A.5.24, A.8.5, A.8.15, A.8.24
Statut : Validé par le RSSI`;

async function sha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function SealVerifierDemo() {
  const [docText, setDocText] = useState(ORIGINAL_SOA_DOC);
  const [referenceHash, setReferenceHash] = useState('');
  const [currentHash, setCurrentHash] = useState('');

  useEffect(() => {
    let active = true;
    sha256Hex(ORIGINAL_SOA_DOC).then((h) => {
      if (active) setReferenceHash(h);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (!docText) {
      setCurrentHash('');
      return;
    }
    sha256Hex(docText).then((h) => {
      if (active) setCurrentHash(h);
    });
    return () => {
      active = false;
    };
  }, [docText]);

  const isIntact = Boolean(referenceHash && currentHash && referenceHash === currentHash);

  return (
    <div>
      <div className="proof-toolbar">
        <button
          type="button"
          className="paroi-btn is-volt"
          onClick={() =>
            setDocText(ORIGINAL_SOA_DOC.replace('Validé par le RSSI', 'Validé par le RSSI.'))
          }
        >
          Altérer 1 caractère
        </button>
        <button
          type="button"
          className="paroi-btn"
          onClick={() => setDocText(ORIGINAL_SOA_DOC)}
        >
          Restaurer le livrable original
        </button>
        <button type="button" className="paroi-btn" onClick={() => setDocText('')}>
          Vider
        </button>
      </div>

      <div className="proof-split">
        <div>
          <label
            htmlFor="toron-soa-ed"
            className="alabaster-kicker"
            style={{ color: 'var(--dark-muted)', display: 'block', marginBottom: '0.45rem' }}
          >
            EXTRAIT DU LIVRABLE SCELLÉ (TENANT DÉMO : MERIDIANE LOGISTICS)
          </label>
          <textarea
            id="toron-soa-ed"
            className="paroi-editor"
            spellCheck={false}
            value={docText}
            onChange={(e) => setDocText(e.target.value)}
            placeholder="Collez ou modifiez le livrable pour recalculer l'empreinte SHA-256..."
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }} aria-live="polite">
          {!docText.trim() ? (
            <div className="paroi-status">
              <strong>Aucun livrable à vérifier</strong>
              <span>Rechargez l'extrait SoA Meridiane Logistics pour calculer son empreinte.</span>
              <div>
                <button
                  type="button"
                  className="paroi-btn"
                  onClick={() => setDocText(ORIGINAL_SOA_DOC)}
                >
                  Charger le livrable scellé
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className={`seal-certificate ${isIntact ? 'is-intact' : 'is-tampered'}`}>
                <div className="seal-cert-head">
                  <ToronPoinconSeal
                    size={30}
                    threadColor={isIntact ? '#7CE8A8' : '#FF6B57'}
                  />
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', opacity: 0.8 }}>
                      POINÇON DE GARANTIE TORON · WEBCRYPTO SHA-256
                    </div>
                    <strong style={{ color: isIntact ? 'var(--verified)' : 'var(--fault)' }}>
                      {isIntact
                        ? 'SCEAU INTÈGRE : EMPREINTE CONCORDANTE'
                        : 'EMPREINTE ALTÉRÉE : DIVERGENCE DÉTECTÉE'}
                    </strong>
                  </div>
                </div>

                <div className="seal-hash-row">
                  <span>EMPREINTE SCELLÉE (RÉFÉRENCE)</span>
                  <code>{referenceHash || 'Calcul...'}</code>
                </div>
                <div className="seal-hash-row">
                  <span>EMPREINTE CALCULÉE EN DIRECT</span>
                  <code style={{ color: isIntact ? 'var(--verified)' : 'var(--fault)' }}>
                    {currentHash || 'Calcul...'}
                  </code>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   DEMO 04: LIVE EU AI ACT (REG. 2024/1689) & ISO/IEC 42001 QUALIFIER
   ========================================================================== */
type AiActRiskLevel = 'interdit' | 'haut_risque' | 'gpai' | 'limite' | 'minimal';

interface AiActDomainSpec {
  key: string;
  label: string;
  level: AiActRiskLevel;
  tierLabel: string;
  basis: string;
  obligations: string[];
}

const AI_ACT_DOMAINS: AiActDomainSpec[] = [
  {
    key: 'rh_recrutement',
    label: 'RH, tri de CV ou évaluation des salariés',
    level: 'haut_risque',
    tierLabel: 'HAUT RISQUE (ANNEXE III)',
    basis: 'Annexe III EU AI Act : système à haut risque soumis à supervision humaine, documentation Annexe IV et FRIA.',
    obligations: [
      'Système de gestion des risques IA continu (Art. 9)',
      'Gouvernance et qualité des jeux de données (Art. 10)',
      'Documentation technique Annexe IV et journalisation automatique (Art. 11-12)',
      'Supervision humaine effective et droit d’arrêt (Art. 14)',
      'Analyse d’impact sur les droits fondamentaux FRIA (Art. 27)',
    ],
  },
  {
    key: 'biometrie',
    label: 'Biométrie temps réel ou notation sociale',
    level: 'interdit',
    tierLabel: 'PRATIQUE INTERDITE (ART. 5)',
    basis: 'Article 5 EU AI Act : pratique interdite dès février 2025, vérification juridique impérative.',
    obligations: [
      'Suspension immédiate ou réarchitecture obligatoire (Art. 5 EU AI Act)',
      'Avis juridique DPO / Direction avant tout déploiement',
    ],
  },
  {
    key: 'chatbot_copilot',
    label: 'Assistant IA interne / Tori (Ollama local + RAG)',
    level: 'limite',
    tierLabel: 'RISQUE LIMITÉ (TRANSPARENCE ART. 50)',
    basis: 'Article 50 EU AI Act : obligation de transparence envers les utilisateurs finaux.',
    obligations: [
      'Informer clairement les utilisateurs qu’ils interagissent avec une IA (Art. 50)',
      'Marquer les contenus générés ou synthétisés par IA',
      'Maîtrise des données et zéro exfiltration cloud (Ollama local + RBAC)',
    ],
  },
  {
    key: 'gpai_modele',
    label: 'Modèle d’IA à usage général (LLM / Fondation)',
    level: 'gpai',
    tierLabel: 'MODÈLE GPAI (ART. 53)',
    basis: 'Article 53 EU AI Act : documentation modèle, politique droit d’auteur et résumé des données d’entraînement.',
    obligations: [
      'Documentation technique du modèle et politique droit d’auteur (Art. 53)',
      'Évaluation des risques systémiques et tests adversariaux si seuil atteint (Art. 55)',
    ],
  },
  {
    key: 'productivite',
    label: 'Tri documentaire ou recherche interne',
    level: 'minimal',
    tierLabel: 'RISQUE MINIMAL (ISO/IEC 42001)',
    basis: 'Risque minimal : bonnes pratiques volontaires et sensibilisation Art. 4 à la maîtrise de l’IA.',
    obligations: [
      'Sensibilisation des équipes aux usages autorisés (Art. 4 maîtrise de l’IA)',
      'Inventaire dans le registre ISO/IEC 42001 et revue périodique',
    ],
  },
];

function EuAiActDemo() {
  const [domainKey, setDomainKey] = useState('rh_recrutement');
  const [usesPersonalData, setUsesPersonalData] = useState(true);

  const selected = useMemo(
    () => AI_ACT_DOMAINS.find((d) => d.key === domainKey) ?? AI_ACT_DOMAINS[0],
    [domainKey]
  );

  const obligations = useMemo(() => {
    const base = [...selected.obligations];
    if (usesPersonalData) {
      base.push('Liaison registre RGPD Art. 30 et analyse d’impact AIPD Art. 35');
    }
    return base;
  }, [selected, usesPersonalData]);

  const statusTone =
    selected.level === 'interdit' || selected.level === 'haut_risque'
      ? 'is-fault'
      : selected.level === 'minimal'
      ? 'is-safe'
      : '';

  return (
    <div>
      <div className="proof-toolbar">
        <button
          type="button"
          className={`paroi-btn ${usesPersonalData ? 'is-volt' : ''}`}
          aria-pressed={usesPersonalData}
          onClick={() => setUsesPersonalData((v) => !v)}
        >
          {usesPersonalData ? '✓ Traite des données personnelles (RGPD)' : '+ Ajouter traitement RGPD'}
        </button>
        <button
          type="button"
          className="paroi-btn"
          onClick={() => {
            setDomainKey('chatbot_copilot');
            setUsesPersonalData(false);
          }}
        >
          Tester le cas Tori (Ollama local)
        </button>
      </div>

      <div className="proof-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <span className="alabaster-kicker" style={{ color: 'var(--dark-muted)', marginBottom: '0.2rem' }}>
            DOMAINE D&apos;USAGE IA À QUALIFIER (MOTEUR TORON EU AI ACT)
          </span>
          {AI_ACT_DOMAINS.map((dom) => {
            const active = dom.key === domainKey;
            return (
              <button
                key={dom.key}
                type="button"
                className={`control-toggle-row ${active ? 'is-proven' : ''}`}
                aria-pressed={active}
                onClick={() => setDomainKey(dom.key)}
              >
                <span className="control-check" aria-hidden="true">
                  {active ? '✓' : '+'}
                </span>
                <span className="control-main">
                  <strong>{dom.label}</strong>
                  <span className="control-ev">{dom.tierLabel}</span>
                </span>
                <span className="control-state">{active ? 'ACTIF' : 'TESTER'}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} aria-live="polite">
          <span className="alabaster-kicker" style={{ color: 'var(--dark-muted)', marginBottom: '0.2rem' }}>
            QUALIFICATION RÉGLEMENTAIRE &amp; OBLIGATIONS GÉNÉRÉES ({obligations.length})
          </span>

          <div className={`paroi-status ${statusTone}`}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color:
                  selected.level === 'interdit' || selected.level === 'haut_risque'
                    ? 'var(--fault)'
                    : selected.level === 'minimal'
                    ? 'var(--verified)'
                    : 'var(--volt)',
              }}
            >
              RÈGLEMENT UE 2024/1689 · ISO/IEC 42001
            </span>
            <strong>{selected.tierLabel}</strong>
            <span style={{ color: 'var(--dark-muted)', fontSize: '0.86rem' }}>{selected.basis}</span>
          </div>

          <div className="paroi-status">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--volt)' }}>
              CHECKLIST D&apos;OBLIGATIONS APPLICABLES
            </span>
            <ul className="aiact-obl-list">
              {obligations.map((obl) => (
                <li key={obl}>{obl}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ToronProofStage() {
  const shutterTrackRef = useRef<HTMLDivElement>(null);
  const bladeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const titleZoomRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<DemoTabId>('mutualisation');
  const tabBtns = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const track = shutterTrackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      bladeRefs.current.forEach((b) => {
        if (b) b.style.transform = 'scaleY(0)';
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
        bladeRefs.current.forEach((blade, idx) => {
          if (!blade) return;
          const distFromCenter = Math.abs(idx - 5.5) / 5.5;
          const local = Math.min(1, Math.max(0, (p - distFromCenter * 0.22) / 0.78));
          blade.style.transform = `scaleY(${1 - local})`;
        });

        if (titleZoomRef.current) {
          const z = 0.84 + Math.min(1, p * 1.15) * 0.16;
          const op = Math.min(1, p * 1.6);
          titleZoomRef.current.style.transform = `scale(${z})`;
          titleZoomRef.current.style.opacity = String(op);
        }
      },
    });
    return () => st.kill();
  }, []);

  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const cur = TABS.findIndex((t) => t.id === tab);
    let next = cur;
    if (e.key === 'ArrowRight') next = (cur + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') next = (cur - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TABS.length - 1;
    else return;
    e.preventDefault();
    setTab(TABS[next].id);
    tabBtns.current[next]?.focus();
  };

  return (
    <section id="demo" className="optical-aperture" aria-labelledby="demo-heading">
      <div ref={shutterTrackRef} className="shutter-pinned-track">
        <div className="shutter-pinned-stage">
          <div ref={titleZoomRef} className="aperture-hero">
            <div
              className="alabaster-kicker"
              style={{ color: 'var(--dark-muted)', marginBottom: '0.6rem' }}
            >
              04 / DÉMONSTRATEUR PRODUIT
            </div>
            <h2 id="demo-heading" className="aperture-title">
              Tester le moteur Toron en direct.
            </h2>
            <p className="aperture-sub">
              Mutualisation multi-référentiels, calcul légal NIS 2, vérification cryptographique
              SHA-256 réelle et qualification EU AI Act (2024/1689) exécutés dans votre navigateur.
            </p>
          </div>

          <div className="shutter-blades" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div key={idx} className="shutter-blade-slot">
                <div
                  ref={(el) => {
                    bladeRefs.current[idx] = el;
                  }}
                  className="shutter-blade"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="proof-stage-wrap" data-nav-land="true">
        <div
          className="proof-tabs"
          role="tablist"
          aria-label="Démonstrateurs interactifs Toron"
          onKeyDown={onTabKey}
        >
          {TABS.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabBtns.current[i] = el;
              }}
              id={`demo-tab-${t.id}`}
              type="button"
              role="tab"
              className="proof-tab"
              aria-selected={tab === t.id}
              tabIndex={tab === t.id ? 0 : -1}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" aria-labelledby={`demo-tab-${tab}`} className="proof-panel">
          {tab === 'mutualisation' && <MutualisationDemo />}
          {tab === 'nis2' && <Nis2TimelineDemo />}
          {tab === 'sceau' && <SealVerifierDemo />}
          {tab === 'aiact' && <EuAiActDemo />}
        </div>
      </div>
    </section>
  );
}
