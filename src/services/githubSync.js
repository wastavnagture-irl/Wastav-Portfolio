/**
 * GitHub API Service with 1-Hour LocalStorage Caching & Graceful Fallbacks
 * Target Account: wastavnagture97-pixel
 */

export const GITHUB_TARGET_USER = 'wastavnagture97-pixel';
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_TARGET_USER}/repos?sort=updated&per_page=30`;
const CACHE_KEY = 'v22_github_repos_wastavnagture97_pixel';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1-Hour Time-To-Live

// Curated Fallback Descriptions for known projects without repository descriptions
const REPO_FALLBACK_DESCRIPTIONS = {
  'Heart-Of-Words': 'Dynamic typography and mathematical particle heart visualization rendered via JavaScript canvas.',
  'Animated-Birthday-Gift': 'Interactive 3D transform gift box unboxing animation engineered with keyframe physics and CSS animations.',
  'Ganesha': 'Artistic vector stroke and generative spiritual particle animation built for web celebrations.',
  'Unfadeable-Flower': 'Procedurally generated blooming botanical canvas with generative mathematical petal geometry.',
  'Neon-Heart': 'Luminescent neon glow shader animation engineered with HTML5 Canvas and mathematical bezier curves.',
  'Birthday-Animation': 'Festive particle burst and celebratory banner animation system with audio-visual synchronization.',
  'Firework-Simulator': 'Interactive canvas-based particle firework simulator with real-time physics and detonation dynamics.',
  'Best-Memories': 'A beautiful friendship day surprise card with interactive digital memories and smooth transitions.',
  'tic-tac-toe-ai': 'Unbeatable game engine implemented with the Minimax adversarial search algorithm and responsive CSS UI.',
  'Sorry': 'Clean responsive emotional card UI with tactile interactive hover animations and typography.'
};

// Static Verified Fallback List (ensures UI is never blank even with no network or cache)
export const STATIC_GITHUB_FALLBACK = [
  {
    name: 'Firework-Simulator',
    description: REPO_FALLBACK_DESCRIPTIONS['Firework-Simulator'],
    language: 'JavaScript',
    topics: ['canvas', 'particles', 'physics', 'interactive'],
    homepage: null,
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Firework-Simulator`,
    stargazers_count: 1,
    fork: false,
    updated_at: '2026-09-11T18:42:36Z'
  },
  {
    name: 'Heart-Of-Words',
    description: REPO_FALLBACK_DESCRIPTIONS['Heart-Of-Words'],
    language: 'JavaScript',
    topics: ['typography', 'canvas', 'creative-coding'],
    homepage: null,
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Heart-Of-Words`,
    stargazers_count: 0,
    fork: false,
    updated_at: '2026-10-18T12:50:52Z'
  },
  {
    name: 'tic-tac-toe-ai',
    description: REPO_FALLBACK_DESCRIPTIONS['tic-tac-toe-ai'],
    language: 'CSS / JS',
    topics: ['ai', 'minimax', 'game-theory'],
    homepage: null,
    html_url: `https://github.com/${GITHUB_TARGET_USER}/tic-tac-toe-ai`,
    stargazers_count: 1,
    fork: false,
    updated_at: '2026-08-08T19:46:38Z'
  },
  {
    name: 'Neon-Heart',
    description: REPO_FALLBACK_DESCRIPTIONS['Neon-Heart'],
    language: 'JavaScript',
    topics: ['neon-glow', 'canvas', 'shader'],
    homepage: null,
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Neon-Heart`,
    stargazers_count: 0,
    fork: false,
    updated_at: '2026-09-11T19:09:52Z'
  },
  {
    name: 'Unfadeable-Flower',
    description: REPO_FALLBACK_DESCRIPTIONS['Unfadeable-Flower'],
    language: 'JavaScript',
    topics: ['generative-art', 'procedural', 'canvas'],
    homepage: null,
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Unfadeable-Flower`,
    stargazers_count: 0,
    fork: false,
    updated_at: '2026-09-12T13:32:35Z'
  },
  {
    name: 'Ganesha',
    description: REPO_FALLBACK_DESCRIPTIONS['Ganesha'],
    language: 'JavaScript',
    topics: ['canvas-art', 'creative-coding'],
    homepage: null,
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Ganesha`,
    stargazers_count: 0,
    fork: false,
    updated_at: '2026-09-15T02:33:18Z'
  },
  {
    name: 'Animated-Birthday-Gift',
    description: REPO_FALLBACK_DESCRIPTIONS['Animated-Birthday-Gift'],
    language: 'CSS / JS',
    topics: ['3d-transforms', 'css-animation'],
    homepage: null,
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Animated-Birthday-Gift`,
    stargazers_count: 0,
    fork: false,
    updated_at: '2026-09-15T16:31:25Z'
  },
  {
    name: 'Best-Memories',
    description: REPO_FALLBACK_DESCRIPTIONS['Best-Memories'],
    language: 'HTML',
    topics: ['interactive-card', 'animation'],
    homepage: null,
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Best-Memories`,
    stargazers_count: 1,
    fork: false,
    updated_at: '2026-08-22T16:49:20Z'
  },
  {
    name: 'Birthday-Animation',
    description: REPO_FALLBACK_DESCRIPTIONS['Birthday-Animation'],
    language: 'JavaScript',
    topics: ['audio-visual', 'confetti', 'interactive'],
    homepage: null,
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Birthday-Animation`,
    stargazers_count: 0,
    fork: false,
    updated_at: '2026-09-11T19:04:18Z'
  },
  {
    name: 'Sorry',
    description: REPO_FALLBACK_DESCRIPTIONS['Sorry'],
    language: 'CSS',
    topics: ['responsive-ui', 'creative-card'],
    homepage: null,
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Sorry`,
    stargazers_count: 0,
    fork: false,
    updated_at: '2026-10-24T13:04:36Z'
  }
];

/**
 * Format repository name cleanly: e.g. "Heart-Of-Words" -> "Heart Of Words", "tic-tac-toe-ai" -> "Tic Tac Toe AI"
 */
export function formatRepoTitle(name = '') {
  if (!name) return 'Untitled Project';
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .split(' ')
    .filter(Boolean)
    .map(word => {
      // Keep well-known abbreviations uppercase
      const upper = word.toUpperCase();
      if (['AI', 'UI', 'UX', '3D', 'CV', 'API', 'OS', 'JS', 'CSS', 'HTML'].includes(upper)) {
        return upper;
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

/**
 * Validate homepage URL (must be valid http/https)
 */
export function validateHomepage(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#' || trimmed === '/') return null;
  if (/^https?:\/\/[a-z0-9]/i.test(trimmed)) {
    return trimmed;
  }
  return null;
}

/**
 * Format timestamp to friendly readable format: "Sep 2026"
 */
export function formatUpdatedDate(dateString) {
  if (!dateString) return 'Recently';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return 'Recently';
    return d.toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return 'Recently';
  }
}

/**
 * Generate a clean, concise description if repository description is missing
 */
export function getRepoDescription(repo) {
  if (repo.description && repo.description.trim().length > 0) {
    return repo.description.trim();
  }
  if (REPO_FALLBACK_DESCRIPTIONS[repo.name]) {
    return REPO_FALLBACK_DESCRIPTIONS[repo.name];
  }
  const cleanTitle = formatRepoTitle(repo.name);
  const lang = repo.language || 'modern web technologies';
  return `${cleanTitle} engineered with ${lang} focusing on clean frontend interaction and responsive design.`;
}

/**
 * Normalize raw GitHub repository item into a clean project card object
 */
export function normalizeRepo(raw) {
  const name = raw.name || 'project';
  const rawTopics = Array.isArray(raw.topics) ? raw.topics : [];
  const primaryLang = raw.language || 'Web';
  const homepage = validateHomepage(raw.homepage);
  const updatedDate = formatUpdatedDate(raw.updated_at);
  const hasPortfolioTopic = rawTopics.includes('portfolio');

  return {
    id: raw.id ? `gh-${raw.id}` : `gh-${name}`,
    name,
    title: formatRepoTitle(name),
    description: getRepoDescription(raw),
    language: primaryLang,
    topics: rawTopics,
    homepage,
    html_url: raw.html_url || `https://github.com/${GITHUB_TARGET_USER}/${name}`,
    stars: raw.stargazers_count ?? 0,
    forks: raw.forks_count ?? 0,
    updated_at: raw.updated_at,
    updated_formatted: updatedDate,
    hasPortfolioTopic,
    isFork: Boolean(raw.fork)
  };
}

/**
 * Read cached repositories from localStorage
 */
function getLocalCache() {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.data)) return null;
    const age = Date.now() - (parsed.timestamp || 0);
    const isExpired = age > CACHE_TTL_MS;
    return {
      data: parsed.data,
      timestamp: parsed.timestamp || Date.now(),
      isExpired,
      age
    };
  } catch (err) {
    console.warn('[GitHub Sync] Error reading localStorage cache:', err);
    return null;
  }
}

/**
 * Save fetched repositories to localStorage
 */
function setLocalCache(data) {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        data,
        timestamp: Date.now()
      })
    );
  } catch (err) {
    console.warn('[GitHub Sync] Error writing to localStorage:', err);
  }
}

/**
 * Filter and sort repositories:
 * 1. Filter out forks (!repo.fork)
 * 2. Prioritize repositories with 'portfolio' topic
 * 3. Gracefully fall back to non-fork repositories sorted by updated_at (descending)
 */
export function processRawRepositories(rawRepos = []) {
  if (!Array.isArray(rawRepos)) return [];

  // Filter out forks by default
  const nonForks = rawRepos.filter(r => !r.fork);
  if (nonForks.length === 0) return [];

  // Check for 'portfolio' topic
  const portfolioTopicRepos = nonForks.filter(r =>
    Array.isArray(r.topics) && r.topics.includes('portfolio')
  );

  let sorted;
  if (portfolioTopicRepos.length > 0) {
    // Prioritize portfolio topic, then sort the rest by updated_at
    const otherRepos = nonForks.filter(
      r => !Array.isArray(r.topics) || !r.topics.includes('portfolio')
    );
    portfolioTopicRepos.sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0));
    otherRepos.sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0));
    sorted = [...portfolioTopicRepos, ...otherRepos];
  } else {
    // Fall back to non-fork repositories sorted by updated_at
    sorted = [...nonForks].sort(
      (a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0)
    );
  }

  return sorted.map(normalizeRepo);
}

/**
 * Main fetch function:
 * - Checks 1-hour localStorage cache first unless forceRefresh is true
 * - Calls GitHub API
 * - Gracefully falls back to cache (even if expired) or static list on error / rate limit
 * - Never throws uncaught errors
 */
export async function fetchGithubProjects(forceRefresh = false) {
  // Check cache first
  const cache = getLocalCache();
  if (!forceRefresh && cache && !cache.isExpired && cache.data.length > 0) {
    return {
      projects: cache.data,
      source: 'cache',
      timestamp: cache.timestamp,
      error: null
    };
  }

  // Attempt live GitHub API call
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8s timeout guard

    const response = await fetch(GITHUB_API_URL, {
      signal: controller.signal,
      headers: {
        Accept: 'application/vnd.github+json'
      }
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        const normalized = processRawRepositories(data);
        if (normalized.length > 0) {
          setLocalCache(normalized);
          return {
            projects: normalized,
            source: 'live',
            timestamp: Date.now(),
            error: null
          };
        }
      }
    }

    // Handle rate-limit (403, 429) or non-ok response
    let errorMessage = `GitHub API returned status ${response.status}`;
    if (response.status === 403 || response.status === 429) {
      errorMessage = 'GitHub API rate limit reached. Displaying cached repositories.';
    }

    // Try fallback to existing cache first (even if expired)
    if (cache && Array.isArray(cache.data) && cache.data.length > 0) {
      return {
        projects: cache.data,
        source: 'cache_fallback',
        timestamp: cache.timestamp,
        error: errorMessage
      };
    }

    // Final fallback to static verified list
    const staticNormalized = processRawRepositories(STATIC_GITHUB_FALLBACK);
    return {
      projects: staticNormalized,
      source: 'static_fallback',
      timestamp: Date.now(),
      error: errorMessage
    };
  } catch (err) {
    const isAbort = err.name === 'AbortError';
    const errorMsg = isAbort
      ? 'GitHub API request timed out.'
      : 'Network error connecting to GitHub API.';

    // Try fallback to existing cache first
    if (cache && Array.isArray(cache.data) && cache.data.length > 0) {
      return {
        projects: cache.data,
        source: 'cache_fallback',
        timestamp: cache.timestamp,
        error: `${errorMsg} Displaying cached projects.`
      };
    }

    // Static fallback
    const staticNormalized = processRawRepositories(STATIC_GITHUB_FALLBACK);
    return {
      projects: staticNormalized,
      source: 'static_fallback',
      timestamp: Date.now(),
      error: `${errorMsg} Displaying verified fallback projects.`
    };
  }
}
