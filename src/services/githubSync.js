/**
 * GitHub API Service with 1-Hour LocalStorage Caching & Graceful Fallbacks
 * Target Account: wastavnagture-irl
 */

export const GITHUB_TARGET_USER = 'wastavnagture-irl';
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_TARGET_USER}/repos?sort=updated&per_page=30`;
const CACHE_KEY = 'v22_github_repos_wastavnagture_irl';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1-Hour Time-To-Live

// Curated Fallback Descriptions for known projects
const REPO_FALLBACK_DESCRIPTIONS = {
  '3d-gesture-universe': '40,000+ particle WebGL universe controlled via dual-hand 21-point MediaPipe computer vision with real-time morphing.',
  'agentic-ai-command-center': 'Autonomous multi-agent command interface, neural task router, and real-time AI workflow orchestrator.',
  'Wastav-Portfolio': 'Dashboard V22 Frosted-Mint Spatial OS single-viewport portfolio engineered with React 19 and Framer Motion.',
  'Wastav-Portfolio2.0': 'Next-generation spatial workspace and developer portfolio iteration with frosted glassmorphic UI architecture.',
  'MoonVerse': 'Immersive cosmic web experience exploring lunar visuals, spatial aesthetics, and smooth interactive animations.',
  'Lumina': 'High-contrast modern web application engineered with fluid animations, glowing glassmorphic surfaces, and responsive design.',
  'NeoCalc-Pro': 'Next-generation precision utility and scientific calculation engine featuring instant keyboard-driven responsiveness.',
  'Diwali': 'Interactive celebration canvas and ambient web visual experience with festive particle animations.'
};

// Clean Titles for known projects
const KNOWN_TITLES = {
  '3d-gesture-universe': '3D Gesture Particle Universe',
  'agentic-ai-command-center': 'Agentic AI Command Center',
  'Wastav-Portfolio': 'Wastav Portfolio (Spatial OS)',
  'Wastav-Portfolio2.0': 'Wastav Portfolio 2.0',
  'MoonVerse': 'MoonVerse',
  'Lumina': 'Lumina',
  'NeoCalc-Pro': 'NeoCalc Pro',
  'Diwali': 'Diwali Celebration Canvas'
};

// Known verified live deployments fallback
const KNOWN_HOMEPAGES = {
  '3d-gesture-universe': 'https://3d-gesture-three.vercel.app',
  'agentic-ai-command-center': 'https://agentic-ai-command-center-j3ij.vercel.app',
  'Wastav-Portfolio': 'https://wastav-portfolio.vercel.app',
  'MoonVerse': 'https://wastavnagture-irl.github.io/MoonVerse/',
  'Lumina': 'https://wastavnagture-irl.github.io/Lumina/',
  'NeoCalc-Pro': 'https://wastavnagture-irl.github.io/NeoCalc-Pro/'
};

// Static Verified Fallback List (ensures UI is never blank even with no network or cache)
export const STATIC_GITHUB_FALLBACK = [
  {
    name: '3d-gesture-universe',
    description: REPO_FALLBACK_DESCRIPTIONS['3d-gesture-universe'],
    language: 'JavaScript',
    topics: ['webgl', 'threejs', 'mediapipe', 'computer-vision', 'particles'],
    homepage: 'https://3d-gesture-three.vercel.app',
    html_url: `https://github.com/${GITHUB_TARGET_USER}/3d-gesture-universe`,
    stargazers_count: 1,
    fork: false,
    updated_at: '2026-11-12T17:48:28Z'
  },
  {
    name: 'agentic-ai-command-center',
    description: REPO_FALLBACK_DESCRIPTIONS['agentic-ai-command-center'],
    language: 'JavaScript',
    topics: ['ai-agents', 'langgraph', 'gemini-api', 'neural-router'],
    homepage: 'https://agentic-ai-command-center-j3ij.vercel.app',
    html_url: `https://github.com/${GITHUB_TARGET_USER}/agentic-ai-command-center`,
    stargazers_count: 1,
    fork: false,
    updated_at: '2026-11-11T11:38:09Z'
  },
  {
    name: 'Wastav-Portfolio',
    description: REPO_FALLBACK_DESCRIPTIONS['Wastav-Portfolio'],
    language: 'JavaScript',
    topics: ['portfolio', 'spatial-os', 'framer-motion', 'react19', 'glassmorphism'],
    homepage: 'https://wastav-portfolio.vercel.app',
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Wastav-Portfolio`,
    stargazers_count: 1,
    fork: false,
    updated_at: '2026-11-14T18:55:12Z'
  },
  {
    name: 'Wastav-Portfolio2.0',
    description: REPO_FALLBACK_DESCRIPTIONS['Wastav-Portfolio2.0'],
    language: 'JavaScript',
    topics: ['portfolio', 'spatial-ui', 'frosted-glass'],
    homepage: null,
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Wastav-Portfolio2.0`,
    stargazers_count: 0,
    fork: false,
    updated_at: '2026-11-15T08:27:14Z'
  },
  {
    name: 'MoonVerse',
    description: REPO_FALLBACK_DESCRIPTIONS['MoonVerse'],
    language: 'HTML',
    topics: ['cosmic', 'interactive-3d', 'astronomy', 'canvas'],
    homepage: 'https://wastavnagture-irl.github.io/MoonVerse/',
    html_url: `https://github.com/${GITHUB_TARGET_USER}/MoonVerse`,
    stargazers_count: 1,
    fork: false,
    updated_at: '2026-10-21T06:06:15Z'
  },
  {
    name: 'Lumina',
    description: REPO_FALLBACK_DESCRIPTIONS['Lumina'],
    language: 'JavaScript',
    topics: ['ui-ux', 'glassmorphism', 'high-contrast', 'css-animations'],
    homepage: 'https://wastavnagture-irl.github.io/Lumina/',
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Lumina`,
    stargazers_count: 1,
    fork: false,
    updated_at: '2026-10-21T06:06:18Z'
  },
  {
    name: 'NeoCalc-Pro',
    description: REPO_FALLBACK_DESCRIPTIONS['NeoCalc-Pro'],
    language: 'CSS / JS',
    topics: ['calculator', 'scientific', 'keyboard-driven', 'precision'],
    homepage: 'https://wastavnagture-irl.github.io/NeoCalc-Pro/',
    html_url: `https://github.com/${GITHUB_TARGET_USER}/NeoCalc-Pro`,
    stargazers_count: 1,
    fork: false,
    updated_at: '2026-10-27T10:02:56Z'
  },
  {
    name: 'Diwali',
    description: REPO_FALLBACK_DESCRIPTIONS['Diwali'],
    language: 'HTML',
    topics: ['festive', 'particles', 'canvas', 'celebration'],
    homepage: null,
    html_url: `https://github.com/${GITHUB_TARGET_USER}/Diwali`,
    stargazers_count: 0,
    fork: false,
    updated_at: '2026-11-07T19:16:16Z'
  }
];

/**
 * Format repository name cleanly: e.g. "3d-gesture-universe" -> "3D Gesture Universe"
 */
export function formatRepoTitle(name = '') {
  if (!name) return 'Untitled Project';
  if (KNOWN_TITLES[name]) return KNOWN_TITLES[name];
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .split(' ')
    .filter(Boolean)
    .map(word => {
      const upper = word.toUpperCase();
      if (['AI', 'UI', 'UX', '3D', 'CV', 'API', 'OS', 'JS', 'CSS', 'HTML', 'PRO'].includes(upper)) {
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
 * Format timestamp to friendly readable format: "Nov 2026"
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
  const homepage = validateHomepage(raw.homepage) || KNOWN_HOMEPAGES[name] || null;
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
    // Gracefully fall back to non-fork repositories sorted by updated_at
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
