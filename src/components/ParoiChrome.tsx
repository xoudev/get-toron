import { useEffect, useRef, useState } from 'react';
import { ToronStratesMark } from './ToronMarks';

export interface ChapterItem {
  id: string;
  file: string;
  label: string;
  world: 'dark' | 'light' | 'volt';
}

export const CHAPTERS: ChapterItem[] = [
  { id: 'ouverture', file: '00.toron', label: 'Toron', world: 'dark' },
  { id: 'exposition', file: '01.constat', label: 'Constat', world: 'dark' },
  { id: 'modele', file: '02.modele', label: 'Modèle', world: 'light' },
  { id: 'modules', file: '03.modules', label: 'Modules', world: 'dark' },
  { id: 'demo', file: '04.demo', label: 'Démo', world: 'dark' },
  { id: 'github', file: '05.source', label: 'GitHub', world: 'volt' },
];

const TRACE_ENTRIES: Array<{ chapterIdx: number; text: string; kind?: 'comment' | 'key' | 'str' }> = [
  { chapterIdx: 0, text: '// 00.TORON_INIT', kind: 'comment' },
  { chapterIdx: 0, text: 'withTenant(meridianeId, () => {', kind: 'key' },
  { chapterIdx: 0, text: '  rls.enforce({ bypass: false })' },
  { chapterIdx: 1, text: '// 01.MUTUALISATION', kind: 'comment' },
  { chapterIdx: 1, text: 'control.bind(["ISO27001", "NIS2"])' },
  { chapterIdx: 1, text: 'tori.rag({ ollama: "qwen2.5:3b", cloud: false })', kind: 'str' },
  { chapterIdx: 1, text: 'evidence.proveOnce()' },
  { chapterIdx: 2, text: '// 02.SUITE_SOUVERAINE', kind: 'comment' },
  { chapterIdx: 2, text: 'curtain.peel(7, "alabaster")', kind: 'key' },
  { chapterIdx: 2, text: 'cmdb.sync(["github", "entra", "iac"])' },
  { chapterIdx: 2, text: 'aiAct.classify("EU-2024/1689")' },
  { chapterIdx: 3, text: '// 03.MODULES_METIER', kind: 'comment' },
  { chapterIdx: 3, text: 'workflow.run("WHEN->IF->THEN")', kind: 'key' },
  { chapterIdx: 3, text: 'jira.syncTicket({ bidirectional: true })' },
  { chapterIdx: 3, text: 'automations.dispatch("slack|teams")', kind: 'str' },
  { chapterIdx: 4, text: '// 04.PREUVE_SCELLEE', kind: 'comment' },
  { chapterIdx: 4, text: 'shutter.open(12, "optical")', kind: 'key' },
  { chapterIdx: 4, text: 'studioV2.export(["pdf:ibm-plex", "docx"])' },
  { chapterIdx: 4, text: 'clamav.scan({ failClosed: true })' },
  { chapterIdx: 4, text: 'poincon.seal(crypto.sha256)', kind: 'str' },
  { chapterIdx: 5, text: '// 05.OPEN_REPO', kind: 'comment' },
  { chapterIdx: 5, text: 'voltFlood.invert(9, "difference")', kind: 'key' },
  { chapterIdx: 5, text: 'repo("github.com/xoudev/Toron")', kind: 'str' },
];

interface ParoiChromeProps {
  activeChapterId: string;
  scrollProgress: number;
  scrollY: number;
  railOpen: boolean;
  onToggleRail: () => void;
  onNavigate: (id: string) => void;
}

export function ParoiChrome({
  activeChapterId,
  scrollProgress,
  scrollY,
  railOpen,
  onToggleRail,
  onNavigate,
}: ParoiChromeProps) {
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeIdx = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const currentChapter = CHAPTERS[activeIdx] ?? CHAPTERS[0];

  const openDrawer = () => {
    const dlg = drawerRef.current;
    if (!dlg || dlg.open) return;
    dlg.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dlg = drawerRef.current;
    if (!dlg || !dlg.open) return;
    dlg.close();
    setDrawerOpen(false);
  };

  useEffect(() => {
    const dlg = drawerRef.current;
    if (!dlg) return;
    const onClose = () => setDrawerOpen(false);
    dlg.addEventListener('close', onClose);
    return () => dlg.removeEventListener('close', onClose);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    closeMenu = false
  ) => {
    e.preventDefault();
    if (closeMenu) closeDrawer();
    onNavigate(id);
  };

  return (
    <>
      <header className="top-timeline">
        <nav className="timeline-tabs" aria-label="Chapitres de Toron">
          {CHAPTERS.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="timeline-tab"
              aria-current={ch.id === activeChapterId ? 'location' : undefined}
              onClick={(e) => handleLinkClick(e, ch.id)}
            >
              {ch.file}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="rail-toggle-btn"
          aria-pressed={railOpen}
          onClick={onToggleRail}
        >
          Audit.log
        </button>

        <div
          className="timeline-progress-line"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
      </header>

      <aside
        className={`trace-rail ${railOpen ? '' : 'is-hidden'}`}
        aria-label="Journal d'architecture Toron synchronisé au défilement"
      >
        <div className="trace-rail-header">
          <span>AUDIT.LOG</span>
          <span>
            Y:{String(Math.round(scrollY)).padStart(5, '0')} · {Math.round(scrollProgress * 100)}%
          </span>
        </div>

        <div className="trace-radar-wrap" aria-hidden="true">
          <div className="trace-radar-fill" style={{ transform: `scaleX(${scrollProgress})` }} />
        </div>

        <div className="trace-lines">
          {TRACE_ENTRIES.map((entry, idx) => {
            const unlocked = entry.chapterIdx <= activeIdx;
            const current = entry.chapterIdx === activeIdx;
            const isLastCurrent =
              current &&
              (idx === TRACE_ENTRIES.length - 1 ||
                TRACE_ENTRIES[idx + 1]?.chapterIdx !== activeIdx);
            return (
              <div
                key={idx}
                className={`trace-line ${unlocked ? 'is-unlocked' : ''} ${
                  current ? 'is-current' : ''
                }`}
              >
                <span className="trace-ln">{String(idx + 1).padStart(2, '0')}</span>
                <span
                  className={
                    entry.kind === 'comment'
                      ? 'trace-comment'
                      : entry.kind === 'key'
                      ? 'trace-key'
                      : entry.kind === 'str'
                      ? 'trace-str'
                      : undefined
                  }
                >
                  {entry.text}
                  {isLastCurrent && (
                    <span className="trace-caret" aria-hidden="true">
                      _
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </aside>

      <div className={`floating-dock-wrap ${railOpen ? 'has-rail' : ''}`}>
        <div
          className={`floating-dock ${
            currentChapter.world === 'light'
              ? 'dock-light'
              : currentChapter.world === 'volt'
              ? 'dock-volt'
              : ''
          }`}
        >
          <a
            href="#ouverture"
            className="dock-brand"
            onClick={(e) => handleLinkClick(e, 'ouverture')}
          >
            <ToronStratesMark size={16} threadColor="#090B0E" />
            <span>TORON</span>
          </a>

          <nav className="dock-links" aria-label="Navigation rapide">
            {CHAPTERS.slice(1, 4).map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                aria-current={ch.id === activeChapterId ? 'location' : undefined}
                onClick={(e) => handleLinkClick(e, ch.id)}
              >
                {ch.label}
              </a>
            ))}
          </nav>

          <a
            href="#demo"
            className="dock-cta"
            onClick={(e) => handleLinkClick(e, 'demo')}
          >
            Démo
          </a>

          <button
            type="button"
            className="dock-menu-btn"
            aria-expanded={drawerOpen}
            aria-controls="toron-mobile-drawer"
            onClick={openDrawer}
          >
            Menu
          </button>
        </div>
      </div>

      <dialog
        ref={drawerRef}
        id="toron-mobile-drawer"
        className="paroi-drawer"
        aria-label="Navigation mobile Toron"
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
      >
        <div className="paroi-drawer-sheet">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--dark-ink)',
              }}
            >
              <ToronStratesMark size={18} threadColor="#D8FF3E" />
              <span>TORON</span>
            </span>
            <button type="button" className="paroi-btn" autoFocus onClick={closeDrawer}>
              Fermer
            </button>
          </div>
          <ul className="paroi-drawer-list">
            {CHAPTERS.map((ch) => (
              <li key={ch.id}>
                <a href={`#${ch.id}`} onClick={(e) => handleLinkClick(e, ch.id, true)}>
                  <span>{ch.label}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', opacity: 0.6 }}>
                    {ch.file}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="https://github.com/xoudev/Toron"
            target="_blank"
            rel="noreferrer"
            className="paroi-btn is-volt"
            style={{ textAlign: 'center', textDecoration: 'none' }}
          >
            Voir xoudev/Toron sur GitHub
          </a>
        </div>
      </dialog>
    </>
  );
}
