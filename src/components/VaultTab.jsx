import { useMemo, useState } from 'react';
import { ExternalLink, FolderGit2, RefreshCw, Search } from 'lucide-react';
import { GITHUB_URL, GITHUB_USER } from '../config';
import { FEATURED_PROJECTS } from '../data/projects';
import { formatRepoTitle } from '../services/githubSync';
import { GithubIcon } from './Icons';
import '../styles/projects-tabs.css';

export default function VaultTab({ syncedProjects, isSyncing, onRefresh }) {
  const [searchQuery, setSearchQuery] = useState('');

  const vaultItems = useMemo(() => {
    const bySlug = new Map();

    for (const repo of syncedProjects) {
      bySlug.set(repo.name.toLowerCase(), {
        name: repo.name,
        title: repo.title,
        description: repo.description,
        language: repo.language,
        stars: repo.stars,
        homepage: repo.homepage,
        html_url: repo.html_url,
        updated_formatted: repo.updated_formatted
      });
    }

    for (const proj of FEATURED_PROJECTS) {
      const key = proj.repoName.toLowerCase();
      if (!bySlug.has(key)) {
        bySlug.set(key, {
          name: proj.slug,
          title: proj.title,
          description: proj.summary,
          language: proj.stack[0],
          stars: 1,
          homepage: proj.live,
          html_url: proj.github,
          updated_formatted: 'Flagship'
        });
      }
    }

    const combined = Array.from(bySlug.values());
    if (!searchQuery.trim()) return combined;

    const q = searchQuery.toLowerCase();
    return combined.filter(
      (r) =>
        (r.name && r.name.toLowerCase().includes(q)) ||
        (r.title && r.title.toLowerCase().includes(q)) ||
        (r.description && r.description.toLowerCase().includes(q)) ||
        (r.language && r.language.toLowerCase().includes(q))
    );
  }, [syncedProjects, searchQuery]);

  return (
    <div className="v22-vault-container">
      <div className="v22-vault-search-row">
        <div className="v22-vault-input-wrap">
          <Search size={16} color="#3f5b51" aria-hidden="true" />
          <input
            type="search"
            className="v22-vault-search-input"
            aria-label="Search GitHub repositories by name, language, or description"
            placeholder="Search repositories by name, language, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="v22-btn-dark"
            title={`View GitHub profile @${GITHUB_USER}`}
          >
            <GithubIcon size={13} />
            <span>@{GITHUB_USER} ↗</span>
          </a>
          <button
            type="button"
            className="v22-btn-mint"
            onClick={onRefresh}
            disabled={isSyncing}
            aria-label="Refresh GitHub Code Vault"
            title="Refresh Code Vault"
          >
            <RefreshCw size={12} className={isSyncing ? 'animate-spin' : ''} aria-hidden="true" />
          </button>
        </div>
      </div>

      {vaultItems.length === 0 ? (
        <div className="v22-empty-state">
          <FolderGit2 size={32} color="#3f5b51" aria-hidden="true" />
          <div className="v22-empty-title">No repositories matched &ldquo;{searchQuery}&rdquo;</div>
          <p className="v22-empty-desc">
            Try another keyword or clear your search filter to inspect all public repositories.
          </p>
          <button type="button" className="v22-btn-dark" onClick={() => setSearchQuery('')}>
            <span>Clear Search</span>
          </button>
        </div>
      ) : (
        <div className="v22-vault-grid">
          {vaultItems.map((repo) => (
            <article key={repo.name} className="v22-bento-card v22-repo-card">
              <div>
                <div className="v22-repo-header">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v22-repo-name"
                  >
                    {repo.title || formatRepoTitle(repo.name)} ↗
                  </a>
                  <span className="v22-card-pill-accent">{repo.language || 'Codebase'}</span>
                </div>

                <p className="v22-repo-desc">
                  {repo.description || 'Public engineering repository and source codebase.'}
                </p>
              </div>

              <div className="v22-repo-meta">
                <span>
                  ★ {repo.stars} {repo.stars === 1 ? 'Star' : 'Stars'}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>{repo.updated_formatted}</span>
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v22-social-icon-btn"
                    >
                      <span>Demo</span>
                      <ExternalLink size={10} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v22-social-icon-btn"
                  >
                    <span>View Code</span>
                    <ExternalLink size={10} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
