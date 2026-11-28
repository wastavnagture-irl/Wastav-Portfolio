import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Cpu, FileText, FolderGit2, LayoutGrid, Sparkles } from 'lucide-react';
import Header from './components/Header';
import Dock from './components/Dock';
import OverviewBento from './components/OverviewBento';

const ProjectsBento = lazy(() => import('./components/ProjectsBento'));
const SkillsBento = lazy(() => import('./components/SkillsBento'));
const VaultTab = lazy(() => import('./components/VaultTab'));
const ResumeTab = lazy(() => import('./components/ResumeTab'));

const DOCK_TABS = [
  { id: 'overview', label: 'Overview // 2.5D Profile', icon: LayoutGrid },
  { id: 'projects', label: 'Featured Builds // Bento & GitHub', icon: Sparkles },
  { id: 'skills', label: 'Skills // Telemetry & Academics', icon: Cpu },
  { id: 'vault', label: 'Code Vault // GitHub Archive', icon: FolderGit2 },
  { id: 'resume', label: 'Resume // ATS-Friendly PDF', icon: FileText }
];

function TabFallback() {
  return (
    <div className="v22-skeleton-grid" role="status" aria-busy="true" aria-label="Loading section">
      {Array.from({ length: 2 }).map((_, i) => (
        <div key={i} className="v22-skeleton-card">
          <div className="v22-skeleton-bar" style={{ width: '45%', height: '16px' }} />
          <div className="v22-skeleton-bar" style={{ width: '80%', height: '24px' }} />
          <div className="v22-skeleton-bar" style={{ width: '100%', height: '64px' }} />
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [hasInteracted, setHasInteracted] = useState(false);
  const [syncedProjects, setSyncedProjects] = useState([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncMeta, setSyncMeta] = useState({
    source: 'cache',
    timestamp: 0,
    error: null
  });
  const hasSyncedRef = useRef(false);

  const loadGithub = useCallback(async (force = false) => {
    setIsSyncing(true);
    try {
      const { fetchGithubProjects } = await import('./services/githubSync');
      const res = await fetchGithubProjects(force);
      setSyncedProjects(res.projects);
      setSyncMeta({
        source: res.source,
        timestamp: res.timestamp,
        error: res.error
      });
      hasSyncedRef.current = true;
    } catch (err) {
      console.warn('[App] Unexpected GitHub sync error:', err);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  const handleSelectTab = useCallback((tabId) => {
    setHasInteracted(true);
    setActiveTab(tabId);
  }, []);

  // Load GitHub repos only when viewing Projects/Vault (never blocks initial Overview LCP)
  useEffect(() => {
    if ((activeTab === 'projects' || activeTab === 'vault') && !hasSyncedRef.current) {
      loadGithub(false);
    }
  }, [activeTab, loadGithub]);

  return (
    <div className="v22-canvas-wrap">
      <a href="#main-viewport" className="skip-to-main">
        Skip to main content
      </a>

      {!isOpen ? (
        <div className="v22-entry-gate v22-pane-enter">
          <button
            type="button"
            className="gate-pill-btn"
            onClick={() => setIsOpen(true)}
          >
            <span className="gate-status-dot" aria-hidden="true" />
            <span>⚡ WASTAV OS // CLICK TO OPEN WORKSPACE</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
          <div className="gate-subtext">
            SPATIAL FROSTED-MINT WORKSPACE · NAGPUR 21°08&apos;N
          </div>
        </div>
      ) : (
        <div className="v22-os-frame">
          <Header activeTab={activeTab} onMinimize={() => setIsOpen(false)} />

          <div className="v22-os-body">
            <Dock
              tabs={DOCK_TABS}
              activeTab={activeTab}
              onSelectTab={handleSelectTab}
            />

            <main id="main-viewport" className="v22-viewport-area" tabIndex={-1}>
              <div
                key={activeTab}
                className={hasInteracted ? 'v22-tab-pane v22-pane-enter' : 'v22-tab-pane'}
              >
                {activeTab === 'overview' && (
                  <OverviewBento onExploreProjects={() => handleSelectTab('projects')} />
                )}

                {activeTab === 'projects' && (
                  <Suspense fallback={<TabFallback />}>
                    <ProjectsBento
                      syncedProjects={syncedProjects}
                      isSyncing={isSyncing}
                      syncMeta={syncMeta}
                      onRefresh={() => loadGithub(true)}
                    />
                  </Suspense>
                )}

                {activeTab === 'skills' && (
                  <Suspense fallback={<TabFallback />}>
                    <SkillsBento />
                  </Suspense>
                )}

                {activeTab === 'vault' && (
                  <Suspense fallback={<TabFallback />}>
                    <VaultTab
                      syncedProjects={syncedProjects}
                      isSyncing={isSyncing}
                      onRefresh={() => loadGithub(true)}
                    />
                  </Suspense>
                )}

                {activeTab === 'resume' && (
                  <Suspense fallback={<TabFallback />}>
                    <ResumeTab />
                  </Suspense>
                )}
              </div>
            </main>
          </div>
        </div>
      )}
    </div>
  );
}
