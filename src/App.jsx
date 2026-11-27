import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutGrid,
  Sparkles,
  Cpu,
  FolderGit2,
  FileText,
  ExternalLink,
  Download,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Award,
  MapPin,
  Terminal,
  Activity,
  Code2,
  Globe,
  Eye,
  Search,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  RefreshCw,
  AlertCircle,
  Clock,
  Star
} from 'lucide-react';
import {
  GITHUB_URL,
  GITHUB_USER,
  GITHUB_PIXEL_USER,
  GITHUB_PIXEL_URL,
  LINKEDIN_URL,
  INSTAGRAM_URL,
  CONTACT_EMAIL,
  PORTFOLIO_REPO_URL
} from './config';
import {
  fetchGithubProjects,
  formatRepoTitle,
  GITHUB_TARGET_USER
} from './services/githubSync';

// Sleek Brand Icons (Clean SVG without lucide-react brand dependency)
function GithubIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedinIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function MailIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

// Featured Projects with Explicit Technical Deep-Dives
const PROJECTS = [
  {
    number: '01',
    slug: '3d-gesture-universe',
    title: '3D Gesture Particle Universe',
    subtitle: 'WEBGL & CV ENGINE // 60 FPS SHADER SIMULATION',
    isDeepDive: true,
    concept:
      'Standard web particle interfaces rely on static 2D mouse inputs, lacking tactile depth and natural spatial responsiveness for complex real-time particle simulations.',
    solution:
      'Engineered an instanced WebGL particle system driven by a real-time dual-hand 21-point MediaPipe computer vision pipeline. Implemented custom GPU vertex shaders and dynamic landmark vector mathematics for zero-latency Heart geometry morphing and shockwave physics running locked at 60 FPS.',
    stack: ['WebGL', 'Three.js', 'MediaPipe CV', 'React 19', 'GPU BufferGeometry', 'Vite'],
    live: 'https://3d-gesture-three.vercel.app',
    github: 'https://github.com/wastavnagture-irl/3d-gesture-universe'
  },
  {
    number: '02',
    slug: 'agentic-ai-command-center',
    title: 'Agentic AI Command Center / Nexus AI',
    subtitle: 'AUTONOMOUS MULTI-AGENT ORCHESTRATION & TELEMETRY',
    isDeepDive: true,
    concept:
      'Managing complex, multi-stage LLM reasoning chains across specialized agents typically suffers from state fragmentation, latency spikes, and opaque decision graphs.',
    solution:
      'Built a centralized reactive command dashboard featuring dynamic agent routing, persistent context buffers, and real-time execution graphs. Built a futuristic telemetry HUD that visualizes autonomous agent decision paths with sub-second feedback.',
    stack: ['React', 'LangGraph', 'Gemini 2.5 API', 'Tailwind CSS', 'Vite', 'Neural Routing'],
    live: 'https://agentic-ai-command-center-j3ij.vercel.app/',
    github: 'https://github.com/wastavnagture-irl/agentic-ai-command-center'
  },
  {
    number: '03',
    slug: 'interactive-2.5d-portfolio',
    title: 'Interactive 2.5D Developer Portfolio',
    subtitle: 'SPATIAL OS // FROSTED-MINT WORKSPACE ARCHITECTURE',
    isDeepDive: true,
    concept:
      'Monolithic vertical-scroll portfolios create visual fatigue, overlap critical content, and fail to reflect spatial computing paradigms or modern desktop OS interaction mechanics.',
    solution:
      'Architected a single-viewport spatial operating system with a floating dark-forest vertical pill dock, spring-damped Framer Motion layoutId transitions, frosted-mint glassmorphic Bento cards, and an isolated 2.5D layered character cutout with zero UI collision.',
    stack: ['React 19', 'Framer Motion', 'Vite', 'CSS Glassmorphism', 'Lucide Icons'],
    live: PORTFOLIO_REPO_URL,
    github: PORTFOLIO_REPO_URL
  },
  {
    number: '04',
    slug: 'moonverse',
    title: 'MoonVerse',
    subtitle: 'COSMIC INTERFACE // IMMERSIVE WEB',
    isDeepDive: false,
    concept:
      'Astronomical visualizations often feel sterile and detached from smooth interactive web narratives.',
    solution:
      'Constructed an atmospheric cosmic web exploration featuring 60 FPS keyframe physics, astro-photometric lighting, and responsive frosted glass panels.',
    stack: ['HTML5 Canvas', 'CSS3 Variables', 'JavaScript ES6', 'Interactive 3D'],
    live: 'https://wastavnagture-irl.github.io/MoonVerse/',
    github: 'https://github.com/wastavnagture-irl/MoonVerse'
  },
  {
    number: '05',
    slug: 'lumina',
    title: 'Lumina',
    subtitle: 'INTERACTION DESIGN // VISUAL SYSTEMS',
    isDeepDive: false,
    concept:
      'Modern dark interfaces frequently struggle with visual hierarchy and tactile micro-interaction feedback.',
    solution:
      'Designed multi-layer frosted glass surfaces with light refraction caustics and fluid CSS state transitions tested across various screen densities.',
    stack: ['HTML5', 'Modern CSS', 'JavaScript ES6', 'UI/UX Systems'],
    live: 'https://wastavnagture-irl.github.io/Lumina/',
    github: 'https://github.com/wastavnagture-irl/Lumina'
  },
  {
    number: '06',
    slug: 'neocalc-pro',
    title: 'NeoCalc Pro',
    subtitle: 'PRECISION COMPUTATION // WEB UTILITY',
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

// 5 Main Vertical Dock Items
const DOCK_TABS = [
  { id: 'overview', label: 'Overview // 2.5D Profile', icon: LayoutGrid },
  { id: 'projects', label: 'Featured Builds // Deep Dives & GitHub', icon: Sparkles },
  { id: 'skills', label: 'Skills // Telemetry & Academics', icon: Cpu },
  { id: 'vault', label: 'Code Vault // GitHub Archive', icon: FolderGit2 },
  { id: 'resume', label: 'Resume // ATS-Friendly PDF', icon: FileText }
];

export default function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [hoveredDock, setHoveredDock] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Dynamic GitHub Projects State (from wastavnagture97-pixel)
  const [syncedProjects, setSyncedProjects] = useState([]);
  const [isSyncing, setIsSyncing] = useState(true);
  const [syncMeta, setSyncMeta] = useState({
    source: 'cache',
    timestamp: Date.now(),
    error: null
  });
  const [projectFilter, setProjectFilter] = useState('all'); // 'all' | 'flagships' | 'synced'

  // Fetch / Sync GitHub projects
  const triggerGithubSync = async (force = false) => {
    setIsSyncing(true);
    try {
      const res = await fetchGithubProjects(force);
      setSyncedProjects(res.projects);
      setSyncMeta({
        source: res.source,
        timestamp: res.timestamp,
        error: res.error
      });
    } catch (err) {
      console.warn('[App] Unexpected GitHub sync error:', err);
    } finally {
      setIsSyncing(false);
    }
  };

  // Initial Sync on Mount
  useEffect(() => {
    triggerGithubSync(false);
  }, []);

  // Copy email helper
  const handleCopyEmail = e => {
    e.preventDefault();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  // Clock in Nagpur IST (21°08'N)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      setCurrentTime(`NAGPUR · ${timeStr} IST`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Filter for Code Vault (searches across synced GitHub projects and flagship builds)
  const vaultItems = useMemo(() => {
    const combined = [
      ...syncedProjects.map(p => ({
        name: p.name,
        title: p.title,
        description: p.description,
        language: p.language,
        stars: p.stars,
        html_url: p.html_url,
        updated_formatted: p.updated_formatted,
        isSynced: true
      })),
      ...PROJECTS.map(p => ({
        name: p.slug,
        title: p.title,
        description: p.concept,
        language: p.stack[0],
        stars: 1,
        html_url: p.github,
        updated_formatted: 'Flagship',
        isSynced: false
      }))
    ];

    if (!searchQuery.trim()) return combined;
    const q = searchQuery.toLowerCase();
    return combined.filter(
      r =>
        (r.name && r.name.toLowerCase().includes(q)) ||
        (r.title && r.title.toLowerCase().includes(q)) ||
        (r.description && r.description.toLowerCase().includes(q)) ||
        (r.language && r.language.toLowerCase().includes(q))
    );
  }, [syncedProjects, searchQuery]);

  return (
    <div className="v22-canvas-wrap">
      {/* Ambient Atmosphere Frosted Glow Orbs */}
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />

      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* =================================================================
             OPTIONAL ENTRY GATE ("CLICK TO OPEN WORKSPACE")
             ================================================================= */
          <motion.div
            key="gate"
            className="v22-entry-gate"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <button className="gate-pill-btn" onClick={() => setIsOpen(true)}>
              <span className="gate-status-dot" />
              <span>⚡ WASTAV OS // CLICK TO OPEN WORKSPACE</span>
              <ArrowRight size={14} />
            </button>
            <div className="gate-subtext">
              DASHBOARD V22 · SPATIAL FROSTED-MINT WORKSPACE · NAGPUR 21°08'N
            </div>
          </motion.div>
        ) : (
          /* =================================================================
             MAIN OS CONTAINER FRAME (100vh Desktop Viewport, Rounded Glass)
             ================================================================= */
          <motion.div
            key="workspace"
            className="v22-os-frame"
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          >
            {/* Top Bar / Workspace Header */}
            <header className="v22-os-header">
              <div className="os-header-left">
                <div className="os-brand-logo">
                  <span className="os-brand-badge">⚡</span>
                  <span>WASTAV // OS</span>
                </div>
                <div className="os-status-pill">
                  <span className="gate-status-dot" />
                  <span>SPATIAL WORKSPACE ACTIVE</span>
                </div>
              </div>

              <div className="os-header-center">
                <span>WORKSPACE</span>
                <span>/</span>
                <strong>
                  {activeTab === 'overview' && '01 // OVERVIEW HUB'}
                  {activeTab === 'projects' && '02 // FEATURED BUILDS & GITHUB SYNC'}
                  {activeTab === 'skills' && '03 // SKILLS & TELEMETRY'}
                  {activeTab === 'vault' && '04 // GITHUB CODE VAULT'}
                  {activeTab === 'resume' && '05 // ATS RESUME PDF'}
                </strong>
              </div>

              <div className="os-header-right">
                <span className="os-time-badge">{currentTime || "NAGPUR 21°08'N"}</span>

                <a
                  href="/Wastav_Nagture_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Wastav_Nagture_Resume.pdf"
                  className="os-action-pill"
                  title="Download Official ATS Resume PDF"
                >
                  <FileText size={12} />
                  <span>ATS RESUME ↓</span>
                </a>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="os-icon-pill"
                  title={`Send Email to ${CONTACT_EMAIL}`}
                >
                  <MailIcon size={14} />
                </a>

                <a
                  href={GITHUB_PIXEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="os-icon-pill"
                  title={`GitHub: @${GITHUB_TARGET_USER}`}
                >
                  <GithubIcon size={14} />
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="os-icon-pill"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon size={14} />
                </a>

                <button
                  className="os-icon-pill"
                  onClick={() => setIsOpen(false)}
                  title="Minimize to Entry Gate"
                  aria-label="Minimize Workspace"
                >
                  <Minimize2 size={13} />
                </button>
              </div>
            </header>

            {/* Workspace Body: Left Vertical Dock + Right Viewport Area */}
            <div className="v22-os-body">
              {/* Left Vertical Dark-Forest Pill Dock */}
              <aside className="v22-dock-wrapper" aria-label="Spatial Navigation Dock">
                <div className="v22-dock-pill">
                  {DOCK_TABS.map(tab => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    const isHovered = hoveredDock === tab.id;

                    return (
                      <div
                        key={tab.id}
                        className="v22-dock-item-rel"
                        onMouseEnter={() => setHoveredDock(tab.id)}
                        onMouseLeave={() => setHoveredDock(null)}
                      >
                        <button
                          className={`v22-dock-btn ${isActive ? 'is-active' : ''}`}
                          onClick={() => setActiveTab(tab.id)}
                          aria-label={tab.label}
                        >
                          <Icon size={19} />
                          {isActive && (
                            <motion.span
                              layoutId="activeDockIcon"
                              className="v22-dock-active-indicator"
                              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                            />
                          )}
                        </button>

                        {/* Tooltip on Hover */}
                        <AnimatePresence>
                          {isHovered && (
                            <motion.div
                              className="v22-dock-tooltip"
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -4 }}
                              transition={{ duration: 0.15 }}
                            >
                              {tab.label}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </aside>

              {/* Right Viewport Area with Smooth Spring AnimatePresence */}
              <main className="v22-viewport-area">
                <AnimatePresence mode="wait">
                  {/* =========================================================
                      TAB 1: OVERVIEW HUB (3x2 BENTO GRID)
                      ========================================================= */}
                  {activeTab === 'overview' && (
                    <motion.div
                      key="overview"
                      className="v22-tab-pane"
                      initial={{ opacity: 0, y: 14, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.99 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    >
                      <div className="v22-overview-grid">
                        {/* 1. Hero Profile Card (Large Left Bento - span 1 col, 2 rows) */}
                        <motion.div
                          className="v22-bento-card v22-hero-card"
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="v22-hero-text-content">
                            <div className="v22-hero-badge">
                              <span className="live-dot" />
                              <span>AI &amp; Data Science Engineer</span>
                            </div>

                            <h1 className="v22-hero-name">
                              Wastav Kishor <span>Nagture</span>
                            </h1>

                            <p className="v22-hero-bio">
                              Designing autonomous intelligence, neural systems, and spatial 3D computing
                              experiences. Turning complex models into code that ships.
                            </p>

                            <div className="v22-hero-actions">
                              <button
                                onClick={() => setActiveTab('projects')}
                                className="v22-btn-dark"
                              >
                                <span>Explore Builds</span>
                                <ArrowRight size={13} />
                              </button>
                              <a
                                href="/Wastav_Nagture_Resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                download="Wastav_Nagture_Resume.pdf"
                                className="v22-btn-mint"
                              >
                                <Download size={13} />
                                <span>Download Resume ↓</span>
                              </a>
                            </div>
                          </div>

                          {/* Cutout Portrait: Anchored cleanly in bottom-right corner (NEVER overlaps text) */}
                          <div className="v22-hero-portrait-stage" aria-hidden="true">
                            <img
                              src="/profile.png"
                              alt="Wastav Nagture"
                              className="v22-hero-portrait-img"
                            />
                          </div>
                        </motion.div>

                        {/* 2. Metric Card 1: 40,000 Particle BufferGeometry (Credible & Benchmarked) */}
                        <motion.div
                          className="v22-bento-card v22-metric-card"
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="v22-card-head">
                            <span className="v22-card-tag">
                              <Activity size={13} />
                              <span>WEBGL BUFFER TELEMETRY // 01</span>
                            </span>
                            <span className="v22-card-pill-accent">OPTIMIZED BUFFER</span>
                          </div>

                          <div>
                            <div className="v22-metric-big-num">
                              40,000<span>+</span>
                            </div>
                            <div className="v22-metric-label">
                              Optimized Particle Buffer Geometry
                            </div>
                          </div>

                          <div className="v22-metric-subline">
                            <CheckCircle2 size={12} color="#10b981" />
                            <span>60 FPS Target · Instanced BufferGeometry on Standard GPUs</span>
                          </div>
                        </motion.div>

                        {/* 3. Metric Card 2: 21-Point MediaPipe CV (Accurate & Grounded) */}
                        <motion.div
                          className="v22-bento-card v22-metric-card"
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="v22-card-head">
                            <span className="v22-card-tag">
                              <Cpu size={13} />
                              <span>COMPUTER VISION INFERENCE // 02</span>
                            </span>
                            <span className="v22-card-pill-accent">CV PIPELINE</span>
                          </div>

                          <div>
                            <div className="v22-metric-big-num">
                              21<span>-Point</span>
                            </div>
                            <div className="v22-metric-label">
                              Dual-Hand MediaPipe Landmark Detection
                            </div>
                          </div>

                          <div className="v22-metric-subline">
                            <CheckCircle2 size={12} color="#10b981" />
                            <span>Sub-16ms Frame Latency · Real-Time Gesture Tracking</span>
                          </div>
                        </motion.div>

                        {/* 4. Featured Spotlight Card (Bottom Middle) */}
                        <motion.div
                          className="v22-bento-card v22-spotlight-card"
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div>
                            <div className="v22-card-head">
                              <span className="v22-card-tag">
                                <Sparkles size={13} />
                                <span>FLAGSHIP SPOTLIGHT // 01</span>
                              </span>
                              <span className="v22-card-pill-accent">LIVE BUILD</span>
                            </div>

                            <div className="v22-spotlight-title">
                              3D Gesture Particle Universe
                            </div>

                            <p className="v22-spotlight-desc">
                              Optimized 40K particle simulation using Three.js BufferGeometry with dual-hand
                              21-point MediaPipe tracking for real-time Heart morphing and shockwave kinematics.
                            </p>
                          </div>

                          <div className="v22-spotlight-footer">
                            <div className="v22-tags-group">
                              <span className="v22-tag-chip">WebGL</span>
                              <span className="v22-tag-chip">Three.js</span>
                              <span className="v22-tag-chip">MediaPipe</span>
                            </div>

                            <a
                              href="https://3d-gesture-three.vercel.app"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="v22-btn-spotlight"
                            >
                              <span>Launch Live</span>
                              <ExternalLink size={11} />
                            </a>
                          </div>
                        </motion.div>

                        {/* 5. Location, Academic & Professional Contact Card (Bottom Right) */}
                        <motion.div
                          className="v22-bento-card v22-telemetry-card"
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="v22-card-head">
                            <span className="v22-card-tag">
                              <MapPin size={13} />
                              <span>BASE &amp; DIRECT CONTACT</span>
                            </span>
                            <span className="v22-card-pill-accent">AVAILABLE</span>
                          </div>

                          <div className="v22-location-block">
                            <div className="v22-location-row">
                              <MapPin size={14} color="#059669" />
                              <span>Nagpur, IN (21°08' N / 79°05' E)</span>
                            </div>
                            <div className="v22-location-sub">
                              PCE — B.Tech in Artificial Intelligence &amp; Data Science
                            </div>
                          </div>

                          {/* Professional Email with Mailto & One-Click Copy */}
                          <div className="v22-email-box">
                            <a
                              href={`mailto:${CONTACT_EMAIL}`}
                              className="v22-email-link"
                              title="Send Email"
                            >
                              <MailIcon size={13} />
                              <span>{CONTACT_EMAIL}</span>
                            </a>

                            <button
                              type="button"
                              onClick={handleCopyEmail}
                              className={`v22-email-copy-btn ${copiedEmail ? 'is-copied' : ''}`}
                              title="Copy Email to Clipboard"
                            >
                              {copiedEmail ? (
                                <>
                                  <Check size={11} />
                                  <span>Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy size={11} />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>

                          <div className="v22-social-pills-row">
                            <a
                              href={GITHUB_PIXEL_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="v22-social-icon-btn"
                              title={`GitHub Profile: @${GITHUB_TARGET_USER}`}
                            >
                              <GithubIcon size={13} />
                              <span>GitHub</span>
                            </a>
                            <a
                              href={LINKEDIN_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="v22-social-icon-btn"
                              title="LinkedIn Profile"
                            >
                              <LinkedinIcon size={13} />
                              <span>LinkedIn</span>
                            </a>
                            <a
                              href={`mailto:${CONTACT_EMAIL}`}
                              className="v22-social-icon-btn"
                              title="Send Email"
                            >
                              <MailIcon size={13} />
                              <span>Email</span>
                            </a>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}

                  {/* =========================================================
                      TAB 2: FEATURED PROJECTS BENTO (TOP 3 + GITHUB SYNCED)
                      ========================================================= */}
                  {activeTab === 'projects' && (
                    <motion.div
                      key="projects"
                      className="v22-tab-pane"
                      initial={{ opacity: 0, y: 14, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.99 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    >
                      {/* Projects Viewport Toolbar & Filter */}
                      <div className="v22-projects-toolbar">
                        <div className="v22-filter-pills">
                          <button
                            className={`v22-filter-pill-btn ${projectFilter === 'all' ? 'is-active' : ''}`}
                            onClick={() => setProjectFilter('all')}
                          >
                            <Sparkles size={11} />
                            <span>All Builds ({PROJECTS.length + syncedProjects.length})</span>
                          </button>
                          <button
                            className={`v22-filter-pill-btn ${projectFilter === 'flagships' ? 'is-active' : ''}`}
                            onClick={() => setProjectFilter('flagships')}
                          >
                            <Cpu size={11} />
                            <span>Top 3 Flagships</span>
                          </button>
                          <button
                            className={`v22-filter-pill-btn ${projectFilter === 'synced' ? 'is-active' : ''}`}
                            onClick={() => setProjectFilter('synced')}
                          >
                            <FolderGit2 size={11} />
                            <span>Synced from GitHub ({syncedProjects.length})</span>
                          </button>
                        </div>

                        <div className="v22-sync-actions">
                          <span className="v22-sync-status-pill">
                            <span className="gate-status-dot" />
                            <span>
                              @{GITHUB_TARGET_USER} · {syncMeta.source === 'live' ? 'LIVE SYNC' : syncMeta.source === 'cache' ? 'CACHED (1H)' : 'VERIFIED'}
                            </span>
                          </span>

                          <button
                            className="v22-btn-sync"
                            onClick={() => triggerGithubSync(true)}
                            disabled={isSyncing}
                            title="Fetch fresh repository data from GitHub API"
                          >
                            <RefreshCw size={12} className={isSyncing ? 'animate-spin' : ''} />
                            <span>{isSyncing ? 'Syncing...' : 'Refresh GitHub'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Error or Rate Limit Notice Banner */}
                      {syncMeta.error && (
                        <div className="v22-sync-notice">
                          <AlertCircle size={13} />
                          <span>{syncMeta.error}</span>
                        </div>
                      )}

                      {/* SECTION 1: TOP 3 FEATURED FLAGSHIP DEEP DIVES */}
                      {(projectFilter === 'all' || projectFilter === 'flagships') && (
                        <div>
                          {projectFilter === 'all' && (
                            <div className="v22-section-separator" style={{ marginTop: 0 }}>
                              <span className="v22-separator-title">
                                <Sparkles size={14} color="#059669" />
                                <span>01 // FEATURED FLAGSHIP BUILDS (DEEP DIVES)</span>
                              </span>
                              <span className="v22-separator-sub">Verified Production Architectures</span>
                            </div>
                          )}

                          <div className="v22-projects-grid">
                            {PROJECTS.filter(p => projectFilter === 'flagships' ? p.isDeepDive : true).map(proj => (
                              <motion.div
                                key={proj.number}
                                className="v22-bento-card v22-project-card"
                                whileHover={{ y: -4 }}
                                transition={{ duration: 0.2 }}
                              >
                                <div>
                                  <div className="v22-card-head">
                                    <span className="v22-project-num">{proj.number} // BUILD</span>
                                    <span className="v22-card-pill-accent">
                                      {proj.isDeepDive ? '★ FLAGSHIP DEEP DIVE' : 'PRODUCTION BUILD'}
                                    </span>
                                  </div>

                                  <h3 className="v22-project-title">{proj.title}</h3>
                                  <p className="v22-project-desc">{proj.subtitle}</p>

                                  {/* Explicit Technical Breakdown (Problem / Concept & Solution) */}
                                  <div className="v22-breakdown-box">
                                    <div className="v22-breakdown-row">
                                      <span className="v22-breakdown-label">PROBLEM / CONCEPT</span>
                                      <p className="v22-breakdown-text">{proj.concept}</p>
                                    </div>
                                    <div className="v22-breakdown-row">
                                      <span className="v22-breakdown-label">SOLUTION &amp; ARCHITECTURE</span>
                                      <p className="v22-breakdown-text">{proj.solution}</p>
                                    </div>
                                  </div>
                                </div>

                                <div>
                                  <div className="v22-project-stack">
                                    {proj.stack.map(st => (
                                      <span key={st} className="v22-stack-pill">
                                        {st}
                                      </span>
                                    ))}
                                  </div>

                                  <div className="v22-project-actions">
                                    <a
                                      href={proj.live}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="v22-proj-btn-live"
                                    >
                                      <span>Live Demo</span>
                                      <ExternalLink size={12} />
                                    </a>
                                    <a
                                      href={proj.github}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="v22-proj-btn-src"
                                    >
                                      <Code2 size={12} />
                                      <span>Source</span>
                                    </a>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* SECTION 2: DYNAMICALLY SYNCED PROJECTS FROM GITHUB */}
                      {(projectFilter === 'all' || projectFilter === 'synced') && (
                        <div>
                          <div className="v22-section-separator">
                            <span className="v22-separator-title">
                              <FolderGit2 size={14} color="#059669" />
                              <span>02 // SYNCED FROM GITHUB (@{GITHUB_TARGET_USER})</span>
                            </span>
                            <span className="v22-separator-sub">
                              {syncedProjects.length} Public Repositories · Cached 1-Hour TTL
                            </span>
                          </div>

                          {/* Loading Skeletons */}
                          {isSyncing && syncedProjects.length === 0 ? (
                            <div className="v22-skeleton-grid">
                              {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="v22-skeleton-card">
                                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <div className="v22-skeleton-bar" style={{ width: '80px', height: '14px' }} />
                                    <div className="v22-skeleton-bar" style={{ width: '60px', height: '14px' }} />
                                  </div>
                                  <div className="v22-skeleton-bar" style={{ width: '65%', height: '22px' }} />
                                  <div className="v22-skeleton-bar" style={{ width: '100%', height: '40px' }} />
                                  <div style={{ display: 'flex', gap: '8px' }}>
                                    <div className="v22-skeleton-bar" style={{ width: '50px', height: '16px' }} />
                                    <div className="v22-skeleton-bar" style={{ width: '60px', height: '16px' }} />
                                  </div>
                                  <div className="v22-skeleton-bar" style={{ width: '100%', height: '36px' }} />
                                </div>
                              ))}
                            </div>
                          ) : syncedProjects.length === 0 ? (
                            /* Empty State */
                            <div className="v22-empty-state">
                              <FolderGit2 size={38} color="#718a82" />
                              <div className="v22-empty-title">No Repositories Loaded</div>
                              <p className="v22-empty-desc">
                                We couldn't locate any public repositories for @{GITHUB_TARGET_USER}. Click
                                below to retry the connection.
                              </p>
                              <button
                                className="v22-btn-dark"
                                onClick={() => triggerGithubSync(true)}
                              >
                                <RefreshCw size={12} />
                                <span>Retry GitHub Connection</span>
                              </button>
                            </div>
                          ) : (
                            /* Synced Grid Cards */
                            <div className="v22-projects-grid">
                              {syncedProjects.map((repo, idx) => (
                                <motion.div
                                  key={repo.id || repo.name}
                                  className="v22-bento-card v22-project-card is-synced"
                                  whileHover={{ y: -4 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <div>
                                    <div className="v22-card-head">
                                      <span className="v22-project-num">
                                        GH // {String(idx + 1).padStart(2, '0')}
                                      </span>
                                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                                        {repo.hasPortfolioTopic && (
                                          <span className="v22-portfolio-badge">
                                            ★ PORTFOLIO TOPIC
                                          </span>
                                        )}
                                        <span className="v22-card-pill-accent">{repo.language}</span>
                                      </div>
                                    </div>

                                    <h3 className="v22-project-title">{repo.title}</h3>
                                    <p className="v22-project-desc">{repo.description}</p>

                                    {/* Topics Badges */}
                                    {repo.topics && repo.topics.length > 0 && (
                                      <div className="v22-topics-list">
                                        {repo.topics.map(t => (
                                          <span key={t} className="v22-topic-tag">
                                            #{t}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>

                                  <div>
                                    {/* Date & Stars Meta */}
                                    <div className="v22-synced-meta-row">
                                      <span className="v22-synced-date">
                                        <Clock size={11} />
                                        <span>Updated {repo.updated_formatted}</span>
                                      </span>
                                      <span>★ {repo.stars} {repo.stars === 1 ? 'Star' : 'Stars'}</span>
                                    </div>

                                    <div className="v22-project-actions">
                                      {/* Live Demo Button: Rendered ONLY if valid homepage URL exists */}
                                      {repo.homepage && (
                                        <a
                                          href={repo.homepage}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="v22-proj-btn-live"
                                        >
                                          <span>Live Demo</span>
                                          <ExternalLink size={12} />
                                        </a>
                                      )}
                                      <a
                                        href={repo.html_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="v22-proj-btn-src"
                                        style={{ flex: repo.homepage ? 'none' : '1' }}
                                      >
                                        <Code2 size={12} />
                                        <span>GitHub Repo</span>
                                      </a>
                                    </div>
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* =========================================================
                      TAB 3: SKILLS, TELEMETRY & ACHIEVEMENTS BENTO
                      ========================================================= */}
                  {activeTab === 'skills' && (
                    <motion.div
                      key="skills"
                      className="v22-tab-pane"
                      initial={{ opacity: 0, y: 14, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.99 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    >
                      <div className="v22-skills-grid">
                        {/* 1. Core Technical Arsenal (span 1 col, 2 rows) */}
                        <motion.div
                          className="v22-bento-card v22-skills-arsenal-card"
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="v22-card-head">
                            <span className="v22-card-tag">
                              <Cpu size={13} />
                              <span>CORE ARSENAL // PRODUCTION READY</span>
                            </span>
                            <span className="v22-card-pill-accent">2026 STACK</span>
                          </div>

                          <div className="v22-skill-category">
                            <div className="v22-skill-cat-title">01 / PROGRAMMING LANGUAGES</div>
                            <div className="v22-skill-pills-row">
                              {['Python', 'C++', 'JavaScript (ES6+)', 'TypeScript', 'HTML5 / CSS3'].map(
                                s => (
                                  <span key={s} className="v22-skill-pill-frosted v22-skill-pill-emerald">
                                    {s}
                                  </span>
                                )
                              )}
                            </div>
                          </div>

                          <div className="v22-skill-category">
                            <div className="v22-skill-cat-title">02 / 3D &amp; FRONTEND COMPUTING</div>
                            <div className="v22-skill-pills-row">
                              {[
                                'React 19',
                                'Three.js',
                                'React Three Fiber',
                                'WebGL Shaders',
                                'MediaPipe CV',
                                'Tailwind CSS',
                                'Framer Motion'
                              ].map(s => (
                                <span key={s} className="v22-skill-pill-frosted">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="v22-skill-category">
                            <div className="v22-skill-cat-title">03 / AUTONOMOUS AI &amp; AGENTS</div>
                            <div className="v22-skill-pills-row">
                              {[
                                'Gemini 2.5 API',
                                'LangGraph',
                                'Multi-Agent Routers',
                                'Computer Vision',
                                'Lovable AI'
                              ].map(s => (
                                <span key={s} className="v22-skill-pill-frosted v22-skill-pill-emerald">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="v22-skill-category">
                            <div className="v22-skill-cat-title">04 / CLOUD &amp; DEPLOYMENT</div>
                            <div className="v22-skill-pills-row">
                              {['Git & GitHub', 'Vercel Edge', 'Netlify', 'Google Cloud', 'Vite'].map(
                                s => (
                                  <span key={s} className="v22-skill-pill-frosted">
                                    {s}
                                  </span>
                                )
                              )}
                            </div>
                          </div>
                        </motion.div>

                        {/* 2. Education Card */}
                        <motion.div
                          className="v22-bento-card"
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="v22-card-head">
                            <span className="v22-card-tag">
                              <GraduationCap size={13} />
                              <span>ACADEMICS // 2025 — PRESENT</span>
                            </span>
                            <span className="v22-card-pill-accent">B.TECH AI &amp; DS</span>
                          </div>

                          <div className="v22-edu-degree">
                            B.Tech in <span>Artificial Intelligence &amp; Data Science</span>
                          </div>
                          <div className="v22-edu-school">
                            Priyadarshini College of Engineering · Nagpur, India
                          </div>
                          <p className="v22-edu-desc">
                            Rigorous academic foundation in deep learning models, statistical machine learning,
                            computational geometry, and high-performance WebGL graphics rendering.
                          </p>
                        </motion.div>

                        {/* 3. Certifications & Events */}
                        <motion.div
                          className="v22-bento-card"
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="v22-card-head">
                            <span className="v22-card-tag">
                              <Award size={13} />
                              <span>CERTIFICATIONS &amp; HACKATHONS</span>
                            </span>
                            <span className="v22-card-pill-accent">VERIFIED</span>
                          </div>

                          <div className="v22-cert-list">
                            <div className="v22-cert-item">
                              <Award size={16} className="v22-cert-icon" />
                              <div>
                                <div className="v22-cert-title">Adobe &amp; UNICEF</div>
                                <div className="v22-cert-sub">Design Fundamentals with AI</div>
                              </div>
                            </div>

                            <div className="v22-cert-item">
                              <Terminal size={16} className="v22-cert-icon" />
                              <div>
                                <div className="v22-cert-title">Techfest IIT Bombay</div>
                                <div className="v22-cert-sub">Nagpur Zonals Participant</div>
                              </div>
                            </div>

                            <div className="v22-cert-item">
                              <Globe size={16} className="v22-cert-icon" />
                              <div>
                                <div className="v22-cert-title">Google Developer Groups (GDG)</div>
                                <div className="v22-cert-sub">DevFest Nagpur — AI &amp; Cloud</div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}

                  {/* =========================================================
                      TAB 4: GITHUB CODE VAULT (SEARCHABLE ACROSS REPOS)
                      ========================================================= */}
                  {activeTab === 'vault' && (
                    <motion.div
                      key="vault"
                      className="v22-tab-pane"
                      initial={{ opacity: 0, y: 14, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.99 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    >
                      <div className="v22-vault-container">
                        {/* Search Bar & Profile Link */}
                        <div className="v22-vault-search-row">
                          <div className="v22-vault-input-wrap">
                            <Search size={16} color="#718a82" />
                            <input
                              type="text"
                              className="v22-vault-search-input"
                              placeholder="Search repositories by name, language, or topic..."
                              value={searchQuery}
                              onChange={e => setSearchQuery(e.target.value)}
                            />
                          </div>

                          <div style={{ display: 'flex', gap: '8px' }}>
                            <a
                              href={GITHUB_PIXEL_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="v22-btn-dark"
                              title={`View GitHub profile @${GITHUB_TARGET_USER}`}
                            >
                              <GithubIcon size={13} />
                              <span>@{GITHUB_TARGET_USER} ↗</span>
                            </a>
                            <button
                              className="v22-btn-mint"
                              onClick={() => triggerGithubSync(true)}
                              disabled={isSyncing}
                              title="Refresh Code Vault"
                            >
                              <RefreshCw size={12} className={isSyncing ? 'animate-spin' : ''} />
                            </button>
                          </div>
                        </div>

                        {/* Repositories Grid */}
                        <div className="v22-vault-grid">
                          {vaultItems.map(repo => (
                            <motion.div
                              key={repo.name}
                              className="v22-bento-card v22-repo-card"
                              whileHover={{ y: -3 }}
                              transition={{ duration: 0.2 }}
                            >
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
                                  <span className="v22-card-pill-accent">
                                    {repo.language || 'Codebase'}
                                  </span>
                                </div>

                                <p className="v22-repo-desc">
                                  {repo.description || 'Public engineering repository and source codebase.'}
                                </p>
                              </div>

                              <div className="v22-repo-meta">
                                <span>★ {repo.stars} {repo.stars === 1 ? 'Star' : 'Stars'}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <span style={{ fontSize: '9px', color: 'var(--text-tertiary)' }}>
                                    {repo.updated_formatted}
                                  </span>
                                  <a
                                    href={repo.html_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="v22-social-icon-btn"
                                  >
                                    <span>View Code</span>
                                    <ExternalLink size={10} />
                                  </a>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* =========================================================
                      TAB 5: RESUME PDF HUB
                      ========================================================= */}
                  {activeTab === 'resume' && (
                    <motion.div
                      key="resume"
                      className="v22-tab-pane"
                      initial={{ opacity: 0, y: 14, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.99 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    >
                      <div className="v22-resume-hub-grid">
                        {/* Details & Actions Card */}
                        <motion.div
                          className="v22-bento-card v22-resume-details-card"
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div>
                            <div className="v22-card-head">
                              <span className="v22-card-tag">
                                <FileText size={13} />
                                <span>OFFICIAL RESUME // 2026 ATS</span>
                              </span>
                              <span className="v22-card-pill-accent">PDF 141 KB</span>
                            </div>

                            <h2 className="v22-hero-name" style={{ fontSize: '28px' }}>
                              Curriculum Vitae &amp; <span>ATS Resume</span>
                            </h2>

                            <p className="v22-hero-bio" style={{ marginTop: '10px' }}>
                              Engineered with clear semantic sections, ATS-compatible headings, complete
                              benchmarks for autonomous multi-agent systems, WebGL shaders, and academic
                              credentials. Direct contact: <strong>{CONTACT_EMAIL}</strong>.
                            </p>

                            <div className="v22-resume-feature-list">
                              <div className="v22-resume-feature-item">
                                <CheckCircle2 size={14} color="#10b981" />
                                <span>ATS-Scored for AI &amp; Full-Stack Software Engineering</span>
                              </div>
                              <div className="v22-resume-feature-item">
                                <CheckCircle2 size={14} color="#10b981" />
                                <span>Verified Links to Live Deployments &amp; GitHub Repos</span>
                              </div>
                              <div className="v22-resume-feature-item">
                                <CheckCircle2 size={14} color="#10b981" />
                                <span>Direct Recruiter Contact: {CONTACT_EMAIL}</span>
                              </div>
                            </div>
                          </div>

                          <div className="v22-resume-cta-col">
                            <a
                              href="/Wastav_Nagture_Resume.pdf"
                              target="_blank"
                              rel="noopener noreferrer"
                              download="Wastav_Nagture_Resume.pdf"
                              className="v22-btn-dark"
                              style={{ justifyContent: 'center' }}
                            >
                              <Download size={14} />
                              <span>Download Resume (PDF)</span>
                            </a>

                            <a
                              href="/Wastav_Nagture_Resume.pdf"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="v22-btn-mint"
                              style={{ justifyContent: 'center' }}
                            >
                              <ExternalLink size={14} />
                              <span>Open PDF in New Window</span>
                            </a>
                          </div>
                        </motion.div>

                        {/* Interactive PDF Preview Card */}
                        <motion.div
                          className="v22-bento-card v22-resume-preview-frame-card"
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                        >
                          <iframe
                            src="/Wastav_Nagture_Resume.pdf#toolbar=0&navpanes=0"
                            title="Wastav Nagture Resume PDF Preview"
                            className="v22-pdf-iframe"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </main>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
