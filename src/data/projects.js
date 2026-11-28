import { PORTFOLIO_REPO_URL } from '../config';

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Builds' },
  { id: 'ai', label: 'AI & Agents' },
  { id: '3d', label: '3D / Three.js' },
  { id: 'web', label: 'Web Apps' }
];

export const FEATURED_PROJECTS = [
  {
    number: '01',
    slug: '3d-gesture-universe',
    repoName: '3d-gesture-universe',
    category: '3d',
    categoryLabel: '3D / THREE.JS',
    featuredSpan: 'hero',
    title: '3D Gesture Particle Universe',
    subtitle: 'WEBGL & CV ENGINE // 60 FPS SHADER SIMULATION',
    summary:
      '40,000+ instanced WebGL particles morphed in real time via dual-hand 21-point MediaPipe computer vision.',
    metricBadge: '40K+ Particles · 60 FPS',
    isDeepDive: true,
    concept:
      'Standard web particle interfaces rely on static 2D mouse inputs, lacking tactile depth and natural spatial responsiveness for complex real-time particle simulations.',
    solution:
      'Engineered an instanced WebGL particle system driven by a real-time dual-hand 21-point MediaPipe computer vision pipeline. Implemented custom GPU vertex shaders and dynamic landmark vector mathematics for zero-latency Heart geometry morphing and shockwave physics running locked at 60 FPS.',
    stack: ['Three.js', 'WebGL', 'MediaPipe CV', 'React 19', 'GPU BufferGeometry', 'Vite'],
    live: 'https://3d-gesture-three.vercel.app',
    github: 'https://github.com/wastavnagture-irl/3d-gesture-universe'
  },
  {
    number: '02',
    slug: 'agentic-ai-command-center',
    repoName: 'agentic-ai-command-center',
    category: 'ai',
    categoryLabel: 'AI & AGENTS',
    featuredSpan: 'wide',
    title: 'Agentic AI Command Center',
    subtitle: 'AUTONOMOUS MULTI-AGENT ORCHESTRATION & TELEMETRY',
    summary:
      'Centralized reactive command center for multi-agent LLM routing, persistent context buffers, and live execution graphs.',
    metricBadge: 'Multi-Agent · Live HUD',
    isDeepDive: true,
    concept:
      'Managing complex, multi-stage LLM reasoning chains across specialized agents typically suffers from state fragmentation, latency spikes, and opaque decision graphs.',
    solution:
      'Built a centralized reactive command dashboard featuring dynamic agent routing, persistent context buffers, and real-time execution graphs. Created a telemetry HUD that visualizes autonomous agent decision paths with sub-second feedback.',
    stack: ['React', 'LangGraph', 'Gemini 2.5 API', 'Neural Routing', 'Tailwind CSS', 'Vite'],
    live: 'https://agentic-ai-command-center-j3ij.vercel.app/',
    github: 'https://github.com/wastavnagture-irl/agentic-ai-command-center'
  },
  {
    number: '03',
    slug: 'interactive-2.5d-portfolio',
    repoName: 'Wastav-Portfolio',
    category: 'web',
    categoryLabel: 'WEB APP',
    featuredSpan: 'standard',
    title: 'Interactive 2.5D Spatial Portfolio',
    subtitle: 'SPATIAL OS // FROSTED-MINT WORKSPACE ARCHITECTURE',
    summary:
      'Single-viewport frosted-glass Spatial OS with 60fps GPU-composited micro-interactions and live GitHub telemetry.',
    metricBadge: '60 FPS · WCAG AA',
    isDeepDive: true,
    concept:
      'Monolithic vertical-scroll portfolios create visual fatigue, overlap critical content, and fail to reflect spatial computing paradigms or modern desktop OS interaction mechanics.',
    solution:
      'Architected a frosted-glass Spatial OS workspace with a floating dark-forest pill dock, LazyMotion spring transitions, translucent bento surfaces without heavy blur overdraw, and a layered 2.5D portrait cutout.',
    stack: ['React 19', 'Framer Motion', 'Vite', 'CSS Glassmorphism', 'Lucide Icons'],
    live: 'https://wastav-portfolio.vercel.app',
    github: PORTFOLIO_REPO_URL
  },
  {
    number: '04',
    slug: 'moonverse',
    repoName: 'MoonVerse',
    category: '3d',
    categoryLabel: '3D / CANVAS',
    featuredSpan: 'standard',
    title: 'MoonVerse',
    subtitle: 'COSMIC INTERFACE // IMMERSIVE WEB',
    summary:
      'Atmospheric lunar and cosmic web explorer with 60fps canvas physics, photometric lighting, and glass HUD panels.',
    metricBadge: '60 FPS Canvas · 3D',
    isDeepDive: false,
    concept:
      'Astronomical visualizations often feel sterile and detached from smooth interactive web narratives.',
    solution:
      'Constructed an atmospheric cosmic web exploration featuring 60 FPS keyframe physics, astro-photometric lighting, and responsive frosted glass panels.',
    stack: ['HTML5 Canvas', 'Interactive 3D', 'CSS3 Variables', 'JavaScript ES6'],
    live: 'https://wastavnagture-irl.github.io/MoonVerse/',
    github: 'https://github.com/wastavnagture-irl/MoonVerse'
  },
  {
    number: '05',
    slug: 'lumina',
    repoName: 'Lumina',
    category: 'web',
    categoryLabel: 'WEB APP',
    featuredSpan: 'standard',
    title: 'Lumina',
    subtitle: 'INTERACTION DESIGN // VISUAL SYSTEMS',
    summary:
      'High-contrast translucent visual system demonstrating specular glass caustics and fluid responsive micro-interactions.',
    metricBadge: 'Glass UI · Responsive',
    isDeepDive: false,
    concept:
      'Modern interfaces frequently struggle with visual hierarchy and tactile micro-interaction feedback.',
    solution:
      'Designed multi-layer frosted glass surfaces with light refraction highlights and fluid CSS state transitions tested across screen densities.',
    stack: ['HTML5', 'Modern CSS', 'JavaScript ES6', 'UI/UX Systems'],
    live: 'https://wastavnagture-irl.github.io/Lumina/',
    github: 'https://github.com/wastavnagture-irl/Lumina'
  },
  {
    number: '06',
    slug: 'neocalc-pro',
    repoName: 'NeoCalc-Pro',
    category: 'web',
    categoryLabel: 'WEB UTILITY',
    featuredSpan: 'standard',
    title: 'NeoCalc Pro',
    subtitle: 'PRECISION COMPUTATION // WEB UTILITY',
    summary:
      'Keyboard-driven scientific calculation engine built with expression trees and zero-latency input buffering.',
    metricBadge: 'Expression Tree · Fast',
    isDeepDive: false,
    concept:
      'Web-based calculators often introduce float precision drift and input lag during rapid keyboard entry.',
    solution:
      'Engineered an instant keyboard-driven calculation engine with mathematical expression trees, trigonometric function buffers, and zero input latency.',
    stack: ['JavaScript ES6', 'CSS3 Variables', 'Mathematical Engine'],
    live: 'https://wastavnagture-irl.github.io/NeoCalc-Pro/',
    github: 'https://github.com/wastavnagture-irl/NeoCalc-Pro'
  }
];

export function inferRepoCategory(repo) {
  const haystack = [
    repo.name,
    repo.description,
    repo.language,
    ...(Array.isArray(repo.topics) ? repo.topics : [])
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (/(three|webgl|3d|mediapipe|particle|canvas|shader)/.test(haystack)) {
    return { id: '3d', label: '3D / THREE.JS' };
  }
  if (/(ai|agent|langgraph|gemini|llm|neural|vision|ml)/.test(haystack)) {
    return { id: 'ai', label: 'AI & AGENTS' };
  }
  return { id: 'web', label: 'WEB APP' };
}
