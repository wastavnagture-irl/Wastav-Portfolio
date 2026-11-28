import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Clock,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  RefreshCw,
  Sparkles
} from 'lucide-react';
import { FEATURED_PROJECTS, PROJECT_CATEGORIES, inferRepoCategory } from '../data/projects';
import { GITHUB_TARGET_USER } from '../services/githubSync';
import ProjectDeepDiveModal from './ProjectDeepDiveModal';
import '../styles/projects-tabs.css';

function getBentoSpanClass(index, totalCount) {
  if (totalCount === 1) return 'span-12';
  if (totalCount === 3) return 'span-4';
  if (totalCount === 5) {
    if (index === 0) return 'span-hero';
    if (index === 1) return 'span-wide';
    return 'span-4';
  }
  if (totalCount >= 6) {
    if (index === 0) return 'span-hero';
    if (index === 1) return 'span-wide';
  }
  return 'span-compact';
}

export default function ProjectsBento({ syncedProjects, isSyncing, syncMeta, onRefresh }) {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedDeepDive, setSelectedDeepDive] = useState(null);

  const { featuredCards, extraGithubCards } = useMemo(() => {
    const syncedMap = new Map(
      syncedProjects.map((repo) => [repo.name.toLowerCase(), repo])
    );

    const mergedFeatured = FEATURED_PROJECTS.map((proj) => {
      const gh = syncedMap.get(proj.repoName.toLowerCase());
      return {
        ...proj,
        live: gh?.homepage || proj.live,
        stars: gh?.stars ?? 1,
        updated_formatted: gh?.updated_formatted || 'Verified',
        topics: gh?.topics?.length ? gh.topics : []
      };
    });

    const curatedSet = new Set(FEATURED_PROJECTS.map((p) => p.repoName.toLowerCase()));
    const remainingGithub = syncedProjects
      .filter((repo) => !curatedSet.has(repo.name.toLowerCase()))
      .map((repo) => {
        const inferred = inferRepoCategory(repo);
        return {
          ...repo,
          category: inferred.id,
          categoryLabel: inferred.label
        };
      });

    return { featuredCards: mergedFeatured, extraGithubCards: remainingGithub };
  }, [syncedProjects]);

  const categoryCounts = useMemo(() => {
    const allItems = [...featuredCards, ...extraGithubCards];
    return {
      all: allItems.length,
      ai: allItems.filter((item) => item.category === 'ai').length,
      '3d': allItems.filter((item) => item.category === '3d').length,
      web: allItems.filter((item) => item.category === 'web').length
    };
  }, [featuredCards, extraGithubCards]);

  const visibleFeatured = useMemo(
    () =>
      categoryFilter === 'all'
        ? featuredCards
        : featuredCards.filter((p) => p.category === categoryFilter),
    [featuredCards, categoryFilter]
  );

  const visibleExtra = useMemo(
    () =>
      categoryFilter === 'all'
        ? extraGithubCards
        : extraGithubCards.filter((p) => p.category === categoryFilter),
    [extraGithubCards, categoryFilter]
  );

  const syncBadgeLabel =
    syncMeta.source === 'live'
      ? 'LIVE SYNC'
      : syncMeta.source === 'cache'
        ? 'CACHED (1H)'
        : 'VERIFIED';

  return (
    <div>
      <div className="v22-projects-toolbar">
        <div className="v22-filter-pills" role="group" aria-label="Filter projects by domain">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`v22-filter-pill-btn ${categoryFilter === cat.id ? 'is-active' : ''}`}
              onClick={() => setCategoryFilter(cat.id)}
              aria-pressed={categoryFilter === cat.id}
            >
              <span>
                {cat.label} ({categoryCounts[cat.id] ?? 0})
              </span>
            </button>
          ))}
        </div>

        <div className="v22-sync-actions">
          <span className="v22-sync-status-pill" aria-live="polite">
            <span className="gate-status-dot" aria-hidden="true" />
            <span>
              @{GITHUB_TARGET_USER} · {syncBadgeLabel}
            </span>
          </span>

          <button
            type="button"
            className="v22-btn-sync"
            onClick={onRefresh}
            disabled={isSyncing}
            title="Fetch fresh repository data from GitHub API"
          >
            <RefreshCw size={12} className={isSyncing ? 'animate-spin' : ''} aria-hidden="true" />
            <span>{isSyncing ? 'Syncing...' : 'Refresh GitHub'}</span>
          </button>
        </div>
      </div>

      {syncMeta.error && (
        <div className="v22-sync-notice" role="status">
          <AlertCircle size={13} aria-hidden="true" />
          <span>{syncMeta.error}</span>
        </div>
      )}

      {visibleFeatured.length > 0 && (
        <section aria-labelledby="featured-bento-heading">
          <div className="v22-section-separator is-first">
            <h2 id="featured-bento-heading" className="v22-separator-title">
              <Sparkles size={14} color="#046c4e" aria-hidden="true" />
              <span>01 // FEATURED BENTO SHOWCASE (AI, 3D &amp; WEB)</span>
            </h2>
            <span className="v22-separator-sub">
              Deduplicated Live Deployments · GitHub Telemetry Merged
            </span>
          </div>

          <div className="v22-bento-projects-grid">
            {visibleFeatured.map((proj, idx) => {
              const spanClass = getBentoSpanClass(idx, visibleFeatured.length);
              const visualTone = proj.category === '3d' ? 'is-3d' : proj.category === 'ai' ? 'is-ai' : '';

              return (
                <article
                  key={proj.slug}
                  className={`v22-bento-card v22-bento-item ${spanClass}`}
                  style={spanClass === 'span-12' ? { gridColumn: 'span 12' } : undefined}
                >
                  <div>
                    <div className={`v22-bento-visual-bar ${visualTone}`}>
                      <span>
                        {proj.number} // {proj.categoryLabel}
                      </span>
                      <span>{proj.metricBadge}</span>
                    </div>

                    <div className="v22-card-head" style={{ marginBottom: '8px' }}>
                      <span className="v22-project-num">
                        ★ {proj.stars} · {proj.updated_formatted}
                      </span>
                      {proj.isDeepDive && (
                        <span className="v22-card-pill-accent">★ FLAGSHIP</span>
                      )}
                    </div>

                    <h3 className="v22-project-title">{proj.title}</h3>
                    <p className="v22-project-subtitle">{proj.subtitle}</p>
                    <p className="v22-project-desc">{proj.summary}</p>
                  </div>

                  <div>
                    <div className="v22-project-stack">
                      {proj.stack.map((tech) => (
                        <span key={tech} className="v22-stack-pill">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="v22-project-actions">
                      {proj.live && (
                        <a
                          href={proj.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="v22-proj-btn-live"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="v22-proj-btn-src"
                      >
                        <Code2 size={12} aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                      <button
                        type="button"
                        className="v22-proj-btn-src"
                        onClick={() => setSelectedDeepDive(proj)}
                        aria-label={`Inspect architecture for ${proj.title}`}
                      >
                        <Layers size={12} aria-hidden="true" />
                        <span>Architecture</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      <section aria-labelledby="more-github-heading">
        <div className="v22-section-separator">
          <h2 id="more-github-heading" className="v22-separator-title">
            <FolderGit2 size={14} color="#046c4e" aria-hidden="true" />
            <span>02 // MORE FROM GITHUB (@{GITHUB_TARGET_USER})</span>
          </h2>
          <span className="v22-separator-sub">
            {visibleExtra.length} Additional Public {visibleExtra.length === 1 ? 'Repository' : 'Repositories'}
          </span>
        </div>

        {isSyncing && syncedProjects.length === 0 ? (
          <div className="v22-skeleton-grid" role="status" aria-busy="true" aria-label="Loading GitHub repositories">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="v22-skeleton-card">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div className="v22-skeleton-bar" style={{ width: '90px', height: '14px' }} />
                  <div className="v22-skeleton-bar" style={{ width: '70px', height: '14px' }} />
                </div>
                <div className="v22-skeleton-bar" style={{ width: '65%', height: '22px' }} />
                <div className="v22-skeleton-bar" style={{ width: '100%', height: '38px' }} />
                <div className="v22-skeleton-bar" style={{ width: '100%', height: '34px' }} />
              </div>
            ))}
          </div>
        ) : visibleFeatured.length === 0 && visibleExtra.length === 0 ? (
          <div className="v22-empty-state">
            <FolderGit2 size={34} color="#3f5b51" aria-hidden="true" />
            <div className="v22-empty-title">No builds match this category</div>
            <p className="v22-empty-desc">
              No repositories matched the selected filter. Reset back to all projects to inspect
              every AI, 3D, and Web build.
            </p>
            <button
              type="button"
              className="v22-btn-dark"
              onClick={() => setCategoryFilter('all')}
            >
              <span>Show All Builds</span>
            </button>
          </div>
        ) : visibleExtra.length === 0 ? (
          <div className="v22-empty-state">
            <FolderGit2 size={30} color="#3f5b51" aria-hidden="true" />
            <div className="v22-empty-title">All matching builds are highlighted above</div>
            <p className="v22-empty-desc">
              Every repository in this category is already featured in Section 01 with full live
              demo and GitHub telemetry.
            </p>
          </div>
        ) : (
          <div className="v22-bento-projects-grid">
            {visibleExtra.map((repo, idx) => (
              <article key={repo.id || repo.name} className="v22-bento-card v22-bento-item is-synced">
                <div>
                  <div className="v22-card-head">
                    <span className="v22-project-num">
                      GH // {String(idx + 1).padStart(2, '0')} · {repo.categoryLabel}
                    </span>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
                      {repo.hasPortfolioTopic && (
                        <span className="v22-portfolio-badge">★ PORTFOLIO</span>
                      )}
                      <span className="v22-card-pill-accent">{repo.language}</span>
                    </div>
                  </div>

                  <h3 className="v22-project-title">{repo.title}</h3>
                  <p className="v22-project-desc">{repo.description}</p>

                  {repo.topics && repo.topics.length > 0 && (
                    <div className="v22-topics-list">
                      {repo.topics.map((t) => (
                        <span key={t} className="v22-topic-tag">
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <div className="v22-synced-meta-row">
                    <span className="v22-synced-date">
                      <Clock size={11} aria-hidden="true" />
                      <span>Updated {repo.updated_formatted}</span>
                    </span>
                    <span>
                      ★ {repo.stars} {repo.stars === 1 ? 'Star' : 'Stars'}
                    </span>
                  </div>

                  <div className="v22-project-actions">
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="v22-proj-btn-live"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v22-proj-btn-src"
                      style={{ flex: repo.homepage ? 'none' : '1' }}
                    >
                      <Code2 size={12} aria-hidden="true" />
                      <span>GitHub Repo</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <ProjectDeepDiveModal
        project={selectedDeepDive}
        onClose={() => setSelectedDeepDive(null)}
      />
    </div>
  );
}
