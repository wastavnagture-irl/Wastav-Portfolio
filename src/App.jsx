import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GITHUB_URL, GITHUB_USER, INSTAGRAM_HANDLE, INSTAGRAM_URL, LINKEDIN_URL } from './config';

const PROJECTS = [
  {
    number: '01',
    slug: '3d-gesture-universe',
    title: '3D Gesture Particle Universe',
    subtitle: 'JARVIS ENGINE / WEBGL EXPERIENCE',
    description:
      '40,000+ particle WebGL universe controlled via dual-hand 21-point MediaPipe computer vision with 3D Heart geometry morphing.',
    highlights: [
      { tag: 'WebGL.GPU', text: '40,000+ particles simulated at 60+ FPS' },
      { tag: 'MediaPipe.CV', text: 'Dual-hand 21-point real-time hand tracking' },
      { tag: 'Physics.Core', text: 'Heart morphing, shockwaves & deflector shield' }
    ],
    stack: ['React', 'Vite', 'Three.js', 'MediaPipe', 'WebGL'],
    live: 'https://3d-gesture-three.vercel.app',
    github: 'https://github.com/wastavnagture-irl/3d-gesture-universe',
    type: 'particle'
  },
  {
    number: '02',
    slug: 'agentic-ai-command-center',
    title: 'Agentic AI Command Center',
    subtitle: 'AUTONOMOUS SYSTEMS / MULTI-AGENT UI',
    description:
      'Autonomous multi-agent command interface, neural task router, and real-time AI workflow orchestrator.',
    highlights: [
      { tag: 'Agent.Router', text: 'Autonomous multi-agent workflow orchestration' },
      { tag: 'Neural.Graph', text: 'Real-time task distribution & memory buffer' },
      { tag: 'Cyber.HUD', text: 'Futuristic real-time telemetry terminal' }
    ],
    stack: ['React', 'AI Agents', 'JavaScript', 'Tailwind CSS', 'Vercel'],
    live: 'https://agentic-ai-command-center-j3ij.vercel.app/',
    github: 'https://github.com/wastavnagture-irl/agentic-ai-command-center',
    type: 'agents'
  },
  {
    number: '03',
    slug: 'moonverse',
    title: 'MoonVerse',
    subtitle: 'COSMIC INTERFACE / IMMERSIVE WEB',
    description:
      'Immersive cosmic web experience exploring lunar visuals, spatial aesthetics, and smooth interactive front-end animations.',
    highlights: [
      { tag: 'Cosmic.3D', text: 'Interactive spatial exploration & lunar mechanics' },
      { tag: 'Animation', text: 'Smooth 60 FPS keyframe physics & glass morphing' },
      { tag: 'Aesthetics', text: 'Astro-photometric lighting & sound design' }
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Interactive UI', 'GitHub Pages'],
    live: 'https://wastavnagture-irl.github.io/MoonVerse/',
    github: 'https://github.com/wastavnagture-irl/MoonVerse',
    type: 'moon'
  },
  {
    number: '04',
    slug: 'lumina',
    title: 'Lumina',
    subtitle: 'VISUAL SYSTEMS / INTERACTION DESIGN',
    description:
      'High-contrast modern web application engineered with fluid animations, glowing glassmorphic surfaces, and responsive interactive design.',
    highlights: [
      { tag: 'Refraction', text: 'Multi-layer frosted glass surfaces & caustics' },
      { tag: 'Precision.UI', text: 'Ultra-tight micro-interactions and tactile state' },
      { tag: 'Responsive', text: 'Adaptive layout matrix for all screen densities' }
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX', 'GitHub Pages'],
    live: 'https://wastavnagture-irl.github.io/Lumina/',
    github: 'https://github.com/wastavnagture-irl/Lumina',
    type: 'lumina'
  },
  {
    number: '05',
    slug: 'neocalc-pro',
    title: 'NeoCalc Pro',
    subtitle: 'PRECISION TOOLS / FRONT-END ENGINEERING',
    description:
      'Next-generation precision utility and scientific calculation engine featuring a sleek cyber-interface and instant keyboard responsiveness.',
    highlights: [
      { tag: 'Engine.v2', text: 'Instant keyboard-driven expression evaluation' },
      { tag: 'Scientific', text: 'Trigonometry, calculus waves & memory buffers' },
      { tag: 'Cyber.Grid', text: 'High-contrast numeric display with error guards' }
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Web Utility', 'GitHub Pages'],
    live: 'https://wastavnagture-irl.github.io/NeoCalc-Pro/',
    github: 'https://github.com/wastavnagture-irl/NeoCalc-Pro',
    type: 'calc'
  }
];

const LIVE_MAP = {
  '3d-gesture-universe': PROJECTS[0].live,
  'agentic-ai-command-center': PROJECTS[1].live,
  'moonverse': PROJECTS[2].live,
  'lumina': PROJECTS[3].live,
  'neocalc-pro': PROJECTS[4].live
};

// Vibrant, High-Contrast Autonomous AI Cursors (Configured with solid bright pills & live status tags)
const AGENTS = [
  { name: 'Claude', color: '#F59E0B', textColor: '#0A0A0C', role: 'Architecture Core', defaultStatus: 'typing code...' },
  { name: 'Cursor', color: '#10B981', textColor: '#0A0A0C', role: 'Full-Stack Engine', defaultStatus: 'layout locked' },
  { name: 'Gemini', color: '#3B82F6', textColor: '#FFFFFF', role: 'Neural Task Router', defaultStatus: 'neural routing' },
  { name: 'v0', color: '#A855F7', textColor: '#FFFFFF', role: 'UI Wireframe Builder', defaultStatus: 'building UI...' },
  { name: 'JARVIS', color: '#FF3B1D', textColor: '#FFFFFF', role: 'System Orchestrator', defaultStatus: 'system active' },
  { name: 'Three.js', color: '#EC4899', textColor: '#0A0A0C', role: '3D Spatial Shaders', defaultStatus: 'shader linked' },
  { name: 'LangGraph', color: '#84CC16', textColor: '#0A0A0C', role: 'Multi-Agent Graphs', defaultStatus: 'graph sync' },
  { name: 'WebGL', color: '#06B6D4', textColor: '#0A0A0C', role: 'Particle Compute 60FPS', defaultStatus: '60fps verified' }
];

const REPO_FALLBACK = [
  {
    name: '3d-gesture-universe',
    description: '40,000+ particle WebGL universe controlled via dual-hand 21-point MediaPipe computer vision with real-time morphing.',
    language: 'JavaScript',
    default_branch: 'main',
    updated_at: '2026-11-12T17:48:28Z',
    stars: 1,
    html_url: 'https://github.com/wastavnagture-irl/3d-gesture-universe'
  },
  {
    name: 'agentic-ai-command-center',
    description: 'Autonomous multi-agent command interface, neural task router, and real-time AI workflow orchestrator.',
    language: 'JavaScript',
    default_branch: 'main',
    updated_at: '2026-11-11T11:38:09Z',
    stars: 1,
    html_url: 'https://github.com/wastavnagture-irl/agentic-ai-command-center'
  },
  {
    name: 'MoonVerse',
    description: 'Immersive cosmic web experience exploring lunar visuals, spatial aesthetics, and smooth interactive front-end animations.',
    language: 'HTML',
    default_branch: 'main',
    updated_at: '2026-10-21T06:06:15Z',
    stars: 1,
    html_url: 'https://github.com/wastavnagture-irl/MoonVerse'
  },
  {
    name: 'Lumina',
    description: 'High-contrast modern web application engineered with fluid animations, glowing glassmorphic surfaces, and responsive design.',
    language: 'JavaScript',
    default_branch: 'main',
    updated_at: '2026-10-21T06:06:18Z',
    stars: 1,
    html_url: 'https://github.com/wastavnagture-irl/Lumina'
  },
  {
    name: 'NeoCalc-Pro',
    description: 'Next-generation precision utility and scientific calculation engine featuring instant keyboard-driven responsiveness.',
    language: 'CSS',
    default_branch: 'main',
    updated_at: '2026-10-27T10:02:56Z',
    stars: 1,
    html_url: 'https://github.com/wastavnagture-irl/NeoCalc-Pro'
  },
  {
    name: 'Diwali',
    description: 'Interactive celebration canvas and ambient web visual experience with festive particle animations.',
    language: 'HTML',
    default_branch: 'main',
    updated_at: '2026-11-07T19:16:16Z',
    stars: 0,
    html_url: 'https://github.com/wastavnagture-irl/Diwali'
  }
];

function Arrow({ diagonal = false }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

const SECTION_TARGETS = [
  { id: 'top', label: 'HERO // AI ARCHITECT CANVAS', agentName: 'Claude', status: 'telemetry verified' },
  { id: 'work', label: '01 // SELECTED BUILDS MATRIX', agentName: 'Three.js', status: 'WebGL 60fps verified' },
  { id: 'archive', label: '02 // GITHUB VAULT ARCHIVE', agentName: 'LangGraph', status: 'vault sync active' },
  { id: 'arsenal', label: '03 // ENGINEERING ARSENAL', agentName: 'Cursor', status: 'stack audited' },
  { id: 'contact', label: '04 // OPEN CHANNEL TERMINAL', agentName: 'Gemini', status: 'channel ready' }
];

// 4-Stage Drag-to-Build Wireframe Assembly + Smooth Section Inspector Layer
function AgentAssemblyAndInspectorOverlay({ active, buildStep, buildProgress }) {
  const [activeSectionId, setActiveSectionId] = useState('top');
  const [sectionBox, setSectionBox] = useState(null);
  const activeIdRef = useRef('top');

  useEffect(() => {
    activeIdRef.current = activeSectionId;
  }, [activeSectionId]);

  // Clean Section IntersectionObserver with threshold: 0.35 (never jumping on fast scrolls)
  useEffect(() => {
    if (!active || buildStep < 4) {
      setSectionBox(null);
      return;
    }

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      entries => {
        const framed = entries.filter(e => e.isIntersecting && e.intersectionRatio >= 0.35);
        if (framed.length > 0) {
          framed.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          const topEntry = framed[0];
          if (topEntry.target && topEntry.target.id) {
            setActiveSectionId(topEntry.target.id);
          }
        }
      },
      {
        threshold: [0.35, 0.5, 0.75]
      }
    );

    SECTION_TARGETS.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [active, buildStep]);

  // Smooth position updates on scroll / resize locked to framed section
  useEffect(() => {
    if (!active || buildStep < 4) return;

    let rafId = null;
    const updatePosition = () => {
      const currentId = activeIdRef.current;
      const el = document.getElementById(currentId);
      if (!el) return;

      const r = el.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // If the section is scrolled completely offscreen, don't show
      if (r.bottom < 50 || r.top > vh - 50) {
        setSectionBox(null);
        return;
      }

      const secMeta = SECTION_TARGETS.find(s => s.id === currentId) || SECTION_TARGETS[0];
      const agent = AGENTS.find(a => a.name === secMeta.agentName) || AGENTS[0];

      // Safe screen boundaries requested: strictly clamped between 32vw and 88vw
      const minX = vw * 0.32;
      const maxX = Math.min(vw * 0.88, vw - 220);

      let targetX;
      let targetY;

      if (currentId === 'top') {
        // In Hero: park safely in outer right margin beside telemetry counters,
        // strictly avoiding Wastav's face and left bio
        targetX = Math.max(minX, Math.min(maxX, vw * 0.82));
        targetY = Math.max(90, Math.min(vh - 90, vh * 0.82));
      } else {
        // In content sections: park at top-right corner of the section container
        targetX = Math.max(minX, Math.min(maxX, r.right - 220));
        targetY = Math.max(90, Math.min(vh - 90, r.top + 50));
      }

      // Smooth section bounding frame (for content sections only, keep Hero 100% clean)
      const boxTop = Math.max(70, Math.min(vh - 120, r.top));
      const boxBottom = Math.min(vh - 60, r.bottom);
      const boxHeight = Math.max(100, boxBottom - boxTop);
      const boxLeft = Math.max(vw * 0.04, r.left);
      const boxWidth = Math.min(vw * 0.92, r.width);

      setSectionBox({
        id: currentId,
        label: secMeta.label,
        agent,
        status: secMeta.status,
        showWireframe: currentId !== 'top',
        box: {
          top: boxTop,
          left: boxLeft,
          width: boxWidth,
          height: boxHeight
        },
        cursor: {
          x: targetX,
          y: targetY
        }
      });
    };

    updatePosition();

    const handleScrollOrResize = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updatePosition);
    };

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [active, buildStep, activeSectionId]);

  if (!active) return null;

  return (
    <div className="agent-overlay-master" aria-hidden="true">
      {/* =========================================================================
          STAGE 0 (0.0s - 0.8s): JARVIS Drag-to-Build 'PORTFOLIO' Header
          ========================================================================= */}
      {buildStep === 0 && (
        <div className="assembly-stage-overlay stage-0">
          <div
            className="expanding-wireframe-rect red-wireframe"
            style={{
              top: '22%',
              left: '5vw',
              width: `${buildProgress * 90}vw`,
              height: 'clamp(110px, 15vw, 210px)'
            }}
          >
            <span className="corner-sq sq-tl" style={{ borderColor: '#FF3B1D' }} />
            <span className="corner-sq sq-tr" style={{ borderColor: '#FF3B1D' }} />
            <span className="corner-sq sq-bl" style={{ borderColor: '#FF3B1D' }} />
            <span className="corner-sq sq-br" style={{ borderColor: '#FF3B1D' }} />
            <div className="wireframe-dimension-badge" style={{ background: '#FF3B1D', color: '#FFFFFF' }}>
              <span>PORTFOLIO CANVAS</span>
              <small>({Math.round(buildProgress * 1440)} × 220)</small>
            </div>
          </div>

          <div
            className="drag-agent-cursor"
            style={{
              transform: `translate3d(clamp(32px, calc(5vw + ${buildProgress * 90}vw), calc(100vw - 220px)), clamp(90px, calc(22% + clamp(110px, 15vw, 210px)), calc(100vh - 90px)), 0)`,
              '--agent-color': '#FF3B1D',
              '--agent-text': '#FFFFFF'
            }}
          >
            <svg className="cursor-pointer-svg" width="16" height="20" viewBox="0 0 16 20" fill="none">
              <path d="M1 1L15 8.5L7.8 10.8L5 18.5L1 1Z" fill="#FF3B1D" stroke="#070709" strokeWidth="1.5" />
            </svg>
            <div className="cursor-pill-group">
              <span className="agent-tag" style={{ background: '#FF3B1D', color: '#FFFFFF' }}>
                <strong>JARVIS</strong>
              </span>
              <span className="agent-status-tag" style={{ borderColor: '#FF3B1D' }}>
                {Math.round(buildProgress * 1440)} × 220 px // PORTFOLIO DRAG
              </span>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          STAGE 1 (0.8s - 1.6s): v0 & Three.js Vertical Cutout Wipe Reveal
          ========================================================================= */}
      {buildStep === 1 && (
        <div className="assembly-stage-overlay stage-1">
          <div
            className="center-portrait-wireframe"
            style={{
              bottom: '0',
              left: '50%',
              transform: 'translateX(-50%) translateY(-95px) scale(1.16)',
              transformOrigin: 'center top',
              width: 'min(720px, 52vw)',
              height: `clamp(460px, 76vh, 780px)`
            }}
          >
            <div
              className="vertical-wipe-rect"
              style={{
                height: `${buildProgress * 100}%`,
                borderColor: '#A855F7'
              }}
            >
              <span className="corner-sq sq-tl" style={{ borderColor: '#A855F7' }} />
              <span className="corner-sq sq-tr" style={{ borderColor: '#A855F7' }} />
              <span className="corner-sq sq-bl" style={{ borderColor: '#EC4899' }} />
              <span className="corner-sq sq-br" style={{ borderColor: '#EC4899' }} />
              <div className="wireframe-dimension-badge" style={{ background: '#A855F7', color: '#FFFFFF' }}>
                <span>CUTOUT PORTRAIT</span>
                <small>(720 × {Math.round(buildProgress * 760)})</small>
              </div>
            </div>
          </div>

          {/* Three.js Cursor dragging down the wipe */}
          <div
            className="drag-agent-cursor"
            style={{
              transform: `translate3d(clamp(32px, calc(50% + min(360px, 26vw) + 6px), calc(100vw - 220px)), clamp(90px, calc(100vh - clamp(460px, 76vh, 780px) + ${buildProgress * 70}vh), calc(100vh - 90px)), 0)`,
              '--agent-color': '#EC4899',
              '--agent-text': '#0A0A0C'
            }}
          >
            <svg className="cursor-pointer-svg" width="16" height="20" viewBox="0 0 16 20" fill="none">
              <path d="M1 1L15 8.5L7.8 10.8L5 18.5L1 1Z" fill="#EC4899" stroke="#070709" strokeWidth="1.5" />
            </svg>
            <div className="cursor-pill-group">
              <span className="agent-tag" style={{ background: '#EC4899', color: '#0A0A0C' }}>
                <strong>Three.js</strong>
              </span>
              <span className="agent-status-tag" style={{ borderColor: '#EC4899' }}>
                720 × {Math.round(buildProgress * 760)} px // 2.5D CUTOUT
              </span>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          STAGE 2 (1.6s - 2.4s): Claude Typewriter & Cursor Button Expand
          ========================================================================= */}
      {buildStep === 2 && (
        <div className="assembly-stage-overlay stage-2">
          {/* Wireframe Box around Left Bio */}
          <div
            className="expanding-wireframe-rect"
            style={{
              position: 'fixed',
              bottom: '40px',
              left: 'clamp(20px, 4vw, 60px)',
              width: 'min(480px, 36vw)',
              height: '360px',
              border: '1.5px dashed #F59E0B'
            }}
          >
            <span className="corner-sq sq-tl" style={{ borderColor: '#F59E0B' }} />
            <span className="corner-sq sq-tr" style={{ borderColor: '#F59E0B' }} />
            <span className="corner-sq sq-bl" style={{ borderColor: '#10B981' }} />
            <span className="corner-sq sq-br" style={{ borderColor: '#10B981' }} />
            <div className="wireframe-dimension-badge" style={{ background: '#F59E0B', color: '#0A0A0C' }}>
              <span>BIO & CTA MATRIX</span>
              <small>(BUILDING)</small>
            </div>
          </div>

          {/* Claude Cursor typing header */}
          <div
            className="drag-agent-cursor"
            style={{
              transform: `translate3d(clamp(32px, min(320px, 28vw), calc(100vw - 220px)), clamp(90px, calc(100vh - 380px), calc(100vh - 90px)), 0)`,
              '--agent-color': '#F59E0B',
              '--agent-text': '#0A0A0C'
            }}
          >
            <svg className="cursor-pointer-svg" width="16" height="20" viewBox="0 0 16 20" fill="none">
              <path d="M1 1L15 8.5L7.8 10.8L5 18.5L1 1Z" fill="#F59E0B" stroke="#070709" strokeWidth="1.5" />
            </svg>
            <div className="cursor-pill-group">
              <span className="agent-tag" style={{ background: '#F59E0B', color: '#0A0A0C' }}>
                <strong>Claude</strong>
              </span>
              <span className="agent-status-tag" style={{ borderColor: '#F59E0B' }}>
                typing: WASTAV NAGTURE
              </span>
            </div>
          </div>

          {/* Cursor Agent dragging button */}
          <div
            className="drag-agent-cursor"
            style={{
              transform: `translate3d(clamp(32px, min(240px, 22vw), calc(100vw - 220px)), clamp(90px, calc(100vh - 170px), calc(100vh - 90px)), 0)`,
              '--agent-color': '#10B981',
              '--agent-text': '#0A0A0C'
            }}
          >
            <svg className="cursor-pointer-svg" width="16" height="20" viewBox="0 0 16 20" fill="none">
              <path d="M1 1L15 8.5L7.8 10.8L5 18.5L1 1Z" fill="#10B981" stroke="#070709" strokeWidth="1.5" />
            </svg>
            <div className="cursor-pill-group">
              <span className="agent-tag" style={{ background: '#10B981', color: '#0A0A0C' }}>
                <strong>Cursor</strong>
              </span>
              <span className="agent-status-tag" style={{ borderColor: '#10B981' }}>
                building CTA // LET'S WORK ↗
              </span>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          STAGE 3 (2.4s - 3.2s): Gemini Telemetry Count-up Highlight
          ========================================================================= */}
      {buildStep === 3 && (
        <div className="assembly-stage-overlay stage-3">
          {/* Wireframe Box around Right Telemetry */}
          <div
            className="expanding-wireframe-rect"
            style={{
              position: 'fixed',
              bottom: '40px',
              right: 'clamp(20px, 4vw, 60px)',
              width: 'min(340px, 26vw)',
              height: '360px',
              border: '1.5px dashed #3B82F6'
            }}
          >
            <span className="corner-sq sq-tl" style={{ borderColor: '#3B82F6' }} />
            <span className="corner-sq sq-tr" style={{ borderColor: '#3B82F6' }} />
            <span className="corner-sq sq-bl" style={{ borderColor: '#3B82F6' }} />
            <span className="corner-sq sq-br" style={{ borderColor: '#3B82F6' }} />
            <div className="wireframe-dimension-badge" style={{ background: '#3B82F6', color: '#FFFFFF' }}>
              <span>TELEMETRY METRICS</span>
              <small>(05 // 40K+ // 21)</small>
            </div>
          </div>

          <div
            className="drag-agent-cursor"
            style={{
              transform: `translate3d(clamp(32px, calc(100vw - min(300px, 24vw)), calc(100vw - 220px)), clamp(90px, calc(100vh - 400px), calc(100vh - 90px)), 0)`,
              '--agent-color': '#3B82F6',
              '--agent-text': '#FFFFFF'
            }}
          >
            <svg className="cursor-pointer-svg" width="16" height="20" viewBox="0 0 16 20" fill="none">
              <path d="M1 1L15 8.5L7.8 10.8L5 18.5L1 1Z" fill="#3B82F6" stroke="#070709" strokeWidth="1.5" />
            </svg>
            <div className="cursor-pill-group">
              <span className="agent-tag" style={{ background: '#3B82F6', color: '#FFFFFF' }}>
                <strong>Gemini</strong>
              </span>
              <span className="agent-status-tag" style={{ borderColor: '#3B82F6' }}>
                telemetry counters roll-up...
              </span>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          STAGE 4 (After 3.2s): Smooth Post-Assembly Inspector
          Locked onto framed sections via IntersectionObserver (threshold: 0.35)
          Strictly clamped within safe boundaries (left: 32vw to 88vw)
          ========================================================================= */}
      {buildStep >= 4 && sectionBox && (
        <>
          {/* Subtle Section Bounding Frame (shown only on framed content sections) */}
          {sectionBox.showWireframe && (
            <div
              className="agent-wireframe-rect section-framed-wireframe"
              style={{
                top: `${sectionBox.box.top}px`,
                left: `${sectionBox.box.left}px`,
                width: `${sectionBox.box.width}px`,
                height: `${sectionBox.box.height}px`,
                borderColor: sectionBox.agent.color
              }}
            >
              <span className="corner-sq sq-tl" style={{ borderColor: sectionBox.agent.color }} />
              <span className="corner-sq sq-tr" style={{ borderColor: sectionBox.agent.color }} />
              <span className="corner-sq sq-bl" style={{ borderColor: sectionBox.agent.color }} />
              <span className="corner-sq sq-br" style={{ borderColor: sectionBox.agent.color }} />

              <div
                className="wireframe-dimension-badge"
                style={{ background: sectionBox.agent.color, color: sectionBox.agent.textColor }}
              >
                <span>{sectionBox.label}</span>
                <small>
                  ({Math.round(sectionBox.box.width)} × {Math.round(sectionBox.box.height)})
                </small>
              </div>
            </div>
          )}

          {/* Smooth Clamped AI Cursor */}
          <div
            className="inspected-agent-cursor"
            style={{
              transform: `translate3d(${sectionBox.cursor.x}px, ${sectionBox.cursor.y}px, 0)`,
              '--agent-color': sectionBox.agent.color,
              '--agent-text': sectionBox.agent.textColor
            }}
          >
            <svg className="cursor-pointer-svg" width="16" height="20" viewBox="0 0 16 20" fill="none">
              <path
                d="M1 1L15 8.5L7.8 10.8L5 18.5L1 1Z"
                fill={sectionBox.agent.color}
                stroke="#070709"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <div className="cursor-pill-group">
              <span
                className="agent-tag"
                style={{ background: sectionBox.agent.color, color: sectionBox.agent.textColor }}
              >
                <strong>{sectionBox.agent.name}</strong>
              </span>
              <span className="agent-status-tag" style={{ borderColor: sectionBox.agent.color }}>
                {sectionBox.status}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function CanvasDust({ type }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !parent || !ctx) return;
    const colors = {
      particle: [255, 59, 29],
      agents: [16, 185, 129],
      moon: [133, 177, 231],
      lumina: [232, 161, 122],
      calc: [255, 104, 72]
    };
    const rgb = colors[type] || colors.particle;
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;
    let particles = [];
    let mouse = { x: -100, y: -100 };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: 28 }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: index % 6 === 0 ? 1.6 : 0.8,
        a: 0.2 + Math.random() * 0.45
      }));
    };

    const onPointerMove = e => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 65 && mdist > 0) {
          p.x += (mdx / mdist) * 0.8;
          p.y += (mdy / mdist) * 0.8;
        }

        if (p.x < -4) p.x = width + 4;
        if (p.x > width + 4) p.x = -4;
        if (p.y < -4) p.y = height + 4;
        if (p.y > height + 4) p.y = -4;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb.join(',')},${p.a})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < 60) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb.join(',')},${(1 - d / 60) * 0.14})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (visible && !raf) raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    parent.addEventListener('pointermove', onPointerMove);
    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            entries => {
              visible = entries[0].isIntersecting;
              visible ? start() : stop();
            },
            { rootMargin: '80px' }
          )
        : null;
    observer?.observe(parent);
    if (!observer) start();
    window.addEventListener('resize', resize);
    return () => {
      stop();
      observer?.disconnect();
      parent.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
    };
  }, [type]);

  return <canvas className="preview-canvas" ref={canvasRef} aria-hidden="true" />;
}

function ProjectPreview({ type }) {
  if (type === 'particle') {
    return (
      <div className="preview-art particle-preview">
        <CanvasDust type="particle" />
        <div className="preview-topline">
          <span>JARVIS / PARTICLE FIELD ENGINE</span>
          <span>
            LIVE SIMULATION <b />
          </span>
        </div>
        <div className="particle-orbit orbit-one" />
        <div className="particle-orbit orbit-two" />
        <div className="particle-core">
          <span />
          <span />
          <span />
        </div>
        <div className="preview-coordinates">
          TRACKING: 21-PT MEDIAPIPE CV
          <br />
          X: 042.18 · Y: 018.64 · Z: -009.02
        </div>
        <div className="preview-bottomline">
          <span>40,000 PARTICLES</span>
          <span>60+ FPS / THREE.JS</span>
        </div>
      </div>
    );
  }
  if (type === 'agents') {
    return (
      <div className="preview-art agents-preview">
        <CanvasDust type="agents" />
        <div className="preview-topline">
          <span>AGENTIC COMMAND / CONTROL HUD</span>
          <span className="green-state">SYSTEM ONLINE</span>
        </div>
        <div className="agent-preview-grid">
          <div className="agent-node node-a">
            ORCHESTRATOR
            <small>LANGGRAPH</small>
          </div>
          <div className="agent-node node-b">
            RESEARCH
            <small>GEMINI 2.5</small>
          </div>
          <div className="agent-node node-c">
            EXECUTOR
            <small>TOOLS / API</small>
          </div>
          <div className="agent-node node-d">
            MEMORY
            <small>VECTOR STORE</small>
          </div>
          <div className="node-connector con-a" />
          <div className="node-connector con-b" />
          <div className="node-connector con-c" />
        </div>
        <div className="preview-bottomline">
          <span>4 NEURAL NODES ACTIVE</span>
          <span>ROUTER: READY</span>
        </div>
      </div>
    );
  }
  if (type === 'moon') {
    return (
      <div className="preview-art moon-preview">
        <CanvasDust type="moon" />
        <div className="preview-topline">
          <span>MOONVERSE / LUNAR EXPLORER</span>
          <span>01:42 UTC</span>
        </div>
        <div className="moon-disc" />
        <div className="moon-star star-a" />
        <div className="moon-star star-b" />
        <div className="moon-star star-c" />
        <div className="moon-label">
          THE QUIET SIDE
          <br />
          <b>OF THE MOON</b>
        </div>
        <div className="preview-bottomline">
          <span>ORBITAL INTERFACE</span>
          <span>SCROLL TO EXPLORE</span>
        </div>
      </div>
    );
  }
  if (type === 'lumina') {
    return (
      <div className="preview-art lumina-preview">
        <CanvasDust type="lumina" />
        <div className="preview-topline">
          <span>LUMINA / DESIGN SYSTEM</span>
          <span>EDITION 04</span>
        </div>
        <div className="lumina-title">
          Light
          <br />
          <em>in motion.</em>
        </div>
        <div className="lumina-glass glass-a" />
        <div className="lumina-glass glass-b" />
        <div className="preview-bottomline">
          <span>INTERFACE STUDY</span>
          <span>GLASSMORPHIC SHADER</span>
        </div>
      </div>
    );
  }
  return (
    <div className="preview-art calc-preview">
      <CanvasDust type="calc" />
      <div className="preview-topline">
        <span>NEOCALC PRO / SCIENTIFIC ENGINE</span>
        <span>PRECISION MODE</span>
      </div>
      <div className="calc-window">
        <div className="calc-expression">sin(45°) × π</div>
        <div className="calc-result">
          2.2214<span>_</span>
        </div>
        <div className="calc-keys">
          <i>sin</i>
          <i>cos</i>
          <i>tan</i>
          <i>√x</i>
          <i>π</i>
          <i>÷</i>
        </div>
      </div>
      <div className="preview-bottomline">
        <span>DEG MODE</span>
        <span>CYBER INTERFACE v2.0</span>
      </div>
    </div>
  );
}

// Architectural Bento Grid Project Card with Corner Crosshair Nodes
function ProjectCard({ project, index, githubUrl, isUnlocked }) {
  const [interactive, setInteractive] = useState(false);
  const [inView, setInView] = useState(false);
  const cardRef = useRef(null);
  const repoUrl = githubUrl || project.github || `${GITHUB_URL}?tab=repositories`;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '100px', threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      className={`project-card ${isUnlocked ? 'is-unlocked' : ''}`}
      id={`project-${project.number}`}
    >
      {/* Corner Crosshairs */}
      <span className="card-cross cross-tl">+</span>
      <span className="card-cross cross-tr">+</span>
      <span className="card-cross cross-bl">+</span>
      <span className="card-cross cross-br">+</span>

      <div className="project-card-header">
        <span className="card-large-number">{project.number}</span>
        <div className="project-status-cluster">
          <span className="project-unlock-badge">
            <b />
            {isUnlocked ? 'NODE UNLOCKED' : 'SYSTEM ENCRYPTED'}
          </span>
          <span className="card-sub-id">FIG. {project.number} // PROD</span>
        </div>
      </div>

      {/* Real Live Scaled-Down Desktop Preview Window (Deferred until in viewport) */}
      <div className={`project-preview-wrap ${interactive ? 'is-interactive' : ''}`}>
        {inView ? (
          <iframe
            className="preview-scaled-iframe"
            title={`${project.title} live desktop preview`}
            src={project.live}
            loading="lazy"
            tabIndex={-1}
            allow="camera; microphone; fullscreen; autoplay; clipboard-read; clipboard-write"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-pointer-lock"
          />
        ) : (
          <div className="preview-deferred-placeholder">
            <div className="preview-placeholder-hud">
              <span className="live-dot" />
              <span>DESKTOP SANDBOX PREVIEW // STANDBY</span>
            </div>
            <div className="preview-placeholder-specs">
              <span>ACTIVE ON VIEWPORT INTERSECTION</span>
            </div>
          </div>
        )}

        {/* Top Status & URL HUD Bar */}
        <div className="preview-topline-hud">
          <span className="preview-live-indicator">
            <b className="live-dot" /> LIVE PREVIEW
          </span>
          <span className="preview-url-display">
            {project.live.replace('https://', '')}
          </span>
          <span className="preview-fps-tag">
            {interactive ? 'INTERACTIVE MODE' : inView ? 'DESKTOP 0.5×' : 'STANDBY'}
          </span>
        </div>

        {/* Idle Mode Hint */}
        {!interactive && inView && (
          <div className="preview-idle-hint">
            <span>PREVIEW SCALED 0.5× · CLICK TOGGLE TO INTERACT</span>
          </div>
        )}
      </div>

      {/* Toggle Live Interactive Preview Button */}
      <button
        className={`preview-toggle ${interactive ? 'active' : ''}`}
        onClick={() => setInteractive(value => !value)}
        aria-expanded={interactive}
      >
        <span>⚡ {interactive ? 'DISABLE INTERACTIVE MODE (LOCK PREVIEW)' : 'TOGGLE LIVE INTERACTIVE PREVIEW'}</span>
        <span className="toggle-mark">{interactive ? '−' : '+'}</span>
      </button>

      {/* Project Details */}
      <div className="project-copy">
        <div className="eyebrow">{project.subtitle}</div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        {/* Highlighted Bullet Points with Editor Selection Bars */}
        <div className="editor-highlights-list">
          {project.highlights.map((h, i) => (
            <div className="editor-highlight-row" key={i}>
              <span className="highlight-tag">{h.tag}</span>
              <span className="highlight-text">{h.text}</span>
            </div>
          ))}
        </div>

        <div className="stack-list">
          {project.stack.map(item => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      {/* Dual Action Footer (Strictly Required on Every Card) */}
      <div className="project-actions">
        <a className="launch-button" href={project.live} target="_blank" rel="noopener noreferrer">
          🚀 LAUNCH LIVE PROJECT <Arrow diagonal />
        </a>
        <a className="source-button" href={repoUrl} target="_blank" rel="noopener noreferrer">
          📂 VIEW GITHUB SOURCE &amp; FILES <Arrow diagonal />
        </a>
      </div>
    </article>
  );
}

function relativeDate(date) {
  if (!date) return 'SYNCED REPOSITORY';
  const diff = Math.max(0, Date.now() - new Date(date).getTime());
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'UPDATED TODAY';
  if (days === 1) return 'UPDATED 1 DAY AGO';
  if (days < 30) return `UPDATED ${days} DAYS AGO`;
  const months = Math.floor(days / 30);
  if (months < 12) return `UPDATED ${months} MONTH${months === 1 ? '' : 'S'} AGO`;
  return `UPDATED ${Math.floor(months / 12)} YEAR${Math.floor(months / 12) === 1 ? '' : 'S'} AGO`;
}

function RepositoryArchive() {
  const [repos, setRepos] = useState(REPO_FALLBACK);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then(response => {
        if (!response.ok) throw new Error(`GitHub API ${response.status}`);
        return response.json();
      })
      .then(data => {
        if (!Array.isArray(data)) throw new Error('Unexpected GitHub response');
        const merged = new Map();
        [...REPO_FALLBACK, ...data].forEach(repo => {
          const key = repo.name.toLowerCase();
          merged.set(key, { ...merged.get(key), ...repo });
        });
        setRepos([...merged.values()].sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0)));
        setError(false);
      })
      .catch(err => {
        if (err.name !== 'AbortError') setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const liveFor = name => {
    const key = name.toLowerCase();
    if (LIVE_MAP[key]) return LIVE_MAP[key];
    if (
      (key.includes('agentic') && (key.includes('command') || key.includes('ai'))) ||
      key.includes('command-center')
    ) {
      return PROJECTS[1].live;
    }
    return null;
  };

  const languages = useMemo(() => {
    return ['ALL', ...new Set(repos.map(repo => (repo.language || 'OTHER').toUpperCase()))];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    return repos.filter(repo => {
      const matchesLanguage = filter === 'ALL' || (repo.language || 'OTHER').toUpperCase() === filter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        (repo.description && repo.description.toLowerCase().includes(q)) ||
        (repo.language && repo.language.toLowerCase().includes(q));
      return matchesLanguage && matchesSearch;
    });
  }, [repos, filter, searchQuery]);

  return (
    <section className="archive-section section-shell" id="archive">
      <div className="section-kicker">
        <span>02 // GITHUB REPOSITORY &amp; SOURCE CODE ARCHIVE</span>
        <span className="kicker-line" />
      </div>

      <div className="section-heading-row">
        <h2>
          <span>THE SOURCE</span>
          <br />
          <span className="heading-highlight">BEHIND THE SIGNAL.</span>
        </h2>
        <div className="section-aside">
          <span className="live-dot" /> LIVE API SYNC
          <br />
          <small>github.com/{GITHUB_USER}</small>
          <div className="vault-profile-links">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LINKEDIN PROFILE ↗
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GITHUB PROFILE ↗
            </a>
          </div>
        </div>
      </div>

      <div className="terminal-frame">
        <div className="terminal-topbar">
          <div className="window-dots">
            <i />
            <i />
            <i />
          </div>
          <span>REPOSITORY_VAULT // PUBLIC_ACCESS</span>
          <span className="terminal-status">
            {loading ? 'SYNCING...' : error ? 'CACHED REPOSITORIES' : 'CONNECTED'}
          </span>
        </div>

        <div className="terminal-intro">
          <span>root@wastav:~/repositories$ ls -la</span>
          <span>{repos.length.toString().padStart(2, '0')} OBJECTS INDEXED</span>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="vault-controls-row">
          <div className="repo-filters">
            {languages.map(language => (
              <button
                key={language}
                className={filter === language ? 'selected' : ''}
                onClick={() => setFilter(language)}
              >
                {language}
              </button>
            ))}
          </div>
          <div className="vault-search-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search repository by name or stack..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="vault-search-input"
            />
            {searchQuery && (
              <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="repo-list">
          {filteredRepos.map(repo => {
            const live = liveFor(repo.name);
            const source = repo.html_url || `${GITHUB_URL}/${repo.name}`;
            return (
              <div className="repo-row" key={repo.name}>
                <div className="repo-identity">
                  <span className="repo-icon">⌘</span>
                  <div>
                    <a className="repo-name" href={source} target="_blank" rel="noopener noreferrer">
                      {repo.name} <Arrow diagonal />
                    </a>
                    <p>{repo.description || 'Public codebase & engineering files on GitHub.'}</p>
                  </div>
                </div>
                <div className="repo-telemetry">
                  <span className="language-pill">
                    <i />
                    {repo.language || 'OTHER'}
                  </span>
                  <span>
                    {repo.default_branch || 'main'} / {relativeDate(repo.updated_at)}
                  </span>
                </div>
                <div className="repo-links">
                  {live ? (
                    <a href={live} target="_blank" rel="noopener noreferrer">
                      🌐 OPEN LIVE URL <Arrow diagonal />
                    </a>
                  ) : (
                    <span className="no-live">SOURCE ARCHIVE ONLY</span>
                  )}
                  <a href={source} target="_blank" rel="noopener noreferrer">
                    📁 BROWSE SOURCE FILES ON GITHUB <Arrow diagonal />
                  </a>
                </div>
              </div>
            );
          })}
          {!filteredRepos.length && (
            <div className="empty-repos">NO REPOSITORIES MATCH "{searchQuery}".</div>
          )}
        </div>

        <div className="terminal-footer">
          <span>
            {error
              ? '✓ SHOWING COMPLETE LOCAL REPOSITORY VAULT (OFFLINE/CACHED SYNC)'
              : loading
              ? 'FETCHING LIVE PUBLIC REPOSITORY METADATA...'
              : '✓ ALL PUBLIC REPOSITORY METADATA SYNCHRONIZED.'}
          </span>
          <span>END OF DIRECTORY</span>
        </div>
      </div>

      <div className="vault-cta-row">
        <a className="archive-cta" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          <span>⚡ EXPLORE COMPLETE GITHUB PROFILE (@{GITHUB_USER})</span>
          <Arrow diagonal />
        </a>
        <a className="vault-linkedin-cta" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
          ↗ CONNECT ON LINKEDIN
        </a>
      </div>
    </section>
  );
}

function App() {
  const [agentsOn, setAgentsOn] = useState(true);
  const [buildStep, setBuildStep] = useState(0); // 0, 1, 2, 3, 4 (4 = complete / smart inspector loop)
  const [buildProgress, setBuildProgress] = useState(0); // 0.0 to 1.0 inside current buildStep
  const [buildKey, setBuildKey] = useState(0);
  const [unlocked, setUnlocked] = useState([]);
  const [agentRepoUrl, setAgentRepoUrl] = useState(null);

  const heroRef = useRef(null);
  const bgPortfolioRef = useRef(null);
  const portraitRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const targetMouseRef = useRef({ x: 0, y: 0 });
  const currentMouseRef = useRef({ x: 0, y: 0 });
  const projectRefs = useRef([]);

  // FIX 1: Prevent reload jumping to middle/bottom of page
  useEffect(() => {
    // 1. Force manual scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // 2. Clear location hash so browser doesn't anchor down to #contact or other sections
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }

    // 3. Force window.scrollTo(0, 0) immediately on mount and inside requestAnimationFrame
    window.scrollTo(0, 0);
    const raf1 = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      const raf2 = requestAnimationFrame(() => {
        window.scrollTo(0, 0);
      });
      return () => cancelAnimationFrame(raf2);
    });

    return () => cancelAnimationFrame(raf1);
  }, []);

  // ANIMATION 1: The 'Drag-to-Build' 4-Stage Wireframe Assembly Timeline over 3.2s
  useEffect(() => {
    let start = null;
    let rafId;

    const animate = time => {
      if (!start) start = time;
      const elapsed = time - start;

      if (elapsed < 800) {
        setBuildStep(0);
        setBuildProgress(elapsed / 800);
      } else if (elapsed < 1600) {
        setBuildStep(1);
        setBuildProgress((elapsed - 800) / 800);
      } else if (elapsed < 2400) {
        setBuildStep(2);
        setBuildProgress((elapsed - 1600) / 800);
      } else if (elapsed < 3200) {
        setBuildStep(3);
        setBuildProgress((elapsed - 2400) / 800);
      } else {
        setBuildStep(4);
        setBuildProgress(1);
        return;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [buildKey]);

  const triggerReplayBuild = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setAgentsOn(true);
    setBuildKey(k => k + 1);
    setBuildStep(0);
    setBuildProgress(0);
  };

  // Fetch dynamic repo url for agentic AI command center if custom repo name exists
  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then(response => {
        if (!response.ok) throw new Error('GitHub API unavailable');
        return response.json();
      })
      .then(data => {
        if (!Array.isArray(data)) return;
        const match = data.find(repo => {
          const name = repo.name.toLowerCase();
          return (
            (name.includes('agentic') && (name.includes('ai') || name.includes('command'))) ||
            (name.includes('command') && name.includes('center'))
          );
        });
        if (match?.html_url) setAgentRepoUrl(match.html_url);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  // ANIMATION 2: Smooth 60FPS Lerped 2.5D Mouse Parallax via requestAnimationFrame
  useEffect(() => {
    let rafId;
    const onMove = e => {
      targetMouseRef.current.x = e.clientX / window.innerWidth - 0.5;
      targetMouseRef.current.y = e.clientY / window.innerHeight - 0.5;
    };
    const onLeave = () => {
      targetMouseRef.current.x = 0;
      targetMouseRef.current.y = 0;
    };

    const lerp = () => {
      const cur = currentMouseRef.current;
      const tgt = targetMouseRef.current;
      cur.x += (tgt.x - cur.x) * 0.08;
      cur.y += (tgt.y - cur.y) * 0.08;

      if (bgPortfolioRef.current) {
        bgPortfolioRef.current.style.transform = `translateX(-50%) translate3d(${cur.x * -40}px, ${cur.y * -20}px, 0)`;
      }
      if (portraitRef.current) {
        portraitRef.current.style.transform = `translateX(-50%) translate3d(${cur.x * 18}px, ${cur.y * 10}px, 0) scale(1.06)`;
      }
      if (leftColRef.current) {
        leftColRef.current.style.transform = `translate3d(${cur.x * 35}px, ${cur.y * 22}px, 0)`;
      }
      if (rightColRef.current) {
        rightColRef.current.style.transform = `translate3d(${cur.x * 35}px, ${cur.y * 22}px, 0)`;
      }

      rafId = requestAnimationFrame(lerp);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(lerp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Intersection observer to unlock project cards as user scrolls
  useEffect(() => {
    const nodes = projectRefs.current.filter(Boolean);
    if (!('IntersectionObserver' in window) || !nodes.length) return;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const n = entry.target.dataset.project;
            setUnlocked(prev => (prev.includes(n) ? prev : [...prev, n]));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      {/* 4-Stage Drag-to-Build Wireframe Assembly + Continuous Smart Inspector Layer */}
      <AgentAssemblyAndInspectorOverlay
        active={agentsOn}
        buildStep={buildStep}
        buildProgress={buildProgress}
      />

      {/* Sticky Glassmorphic Navigation Bar */}
      <header className="site-nav">
        <a href="#top" className="brand-mark">
          <span className="brand-symbol">
            W<span>.</span>
          </span>
          <span>
            WASTAV NAGTURE
            <small>AI &amp; DS ENGINEER</small>
          </span>
        </a>
        <nav>
          <a href="#top">HOME</a>
          <a href="#work">
            PROJECTS <i>01</i>
          </a>
          <a href="#archive">
            GITHUB VAULT <i>02</i>
          </a>
          <a href="#arsenal">
            SKILLS <i>03</i>
          </a>
          <a className="nav-external" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LINKEDIN ↗
          </a>
          <a className="nav-external" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GITHUB ↗
          </a>
        </nav>
        <div className="nav-social-quick">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
            in
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            GH
          </a>
        </div>
        <a className="nav-contact" href="#contact">
          LET'S TALK <Arrow diagonal />
        </a>
      </header>

      <main>
        {/* =================================================================
            HERO SECTION: 3-COLUMN SPLIT + GIANT 'PORTFOLIO' BEHIND PORTRAIT
            ================================================================= */}
        <section className={`hero ${buildStep < 4 ? 'is-building-hero' : ''}`} id="top" ref={heroRef}>
          {/* Subtle background matrix dot grid */}
          <div className="hero-grid" />

          {/* TOPLINE METADATA BAR (POSITIONED ABOVE PORTFOLIO SO IT NEVER CROSSES LETTERS) */}
          <div className="hero-topline">
            <span>
              <i className="live-dot" /> INDEPENDENT AI / CREATIVE TECHNOLOGY
            </span>
            <span>21°08' N / 79°05' E — NAGPUR, IN</span>
          </div>

          {/* BACKGROUND LAYER (z-10): Giant Solid Edge-to-Edge PORTFOLIO Title */}
          <div
            className={`hero-bg-portfolio ${buildStep >= 1 ? 'is-visible' : 'is-hidden-init'}`}
            ref={bgPortfolioRef}
            data-agent-target="PORTFOLIO // Hero Canvas"
            aria-hidden="true"
          >
            PORTFOLIO
          </div>

          {/* 3-COLUMN HERO COMPOSITION */}
          <div className="hero-content-columns">
            {/* LEFT COLUMN (z-30, Left-Aligned): Intro, Stacked Name, Bio & Solid Button */}
            <div
              className={`hero-left-col ${buildStep >= 2 ? 'is-visible' : 'is-hidden-init'}`}
              ref={leftColRef}
              data-agent-target="Hero Bio // Wastav Nagture"
            >
              <span className="hero-greeting">Hello, I'm</span>
              <h1 className="hero-name-stacked">
                {buildStep === 2 ? (
                  <>
                    <span>{'WASTAV'.slice(0, Math.min(6, Math.ceil(buildProgress * 14)))}</span>
                    <span>
                      {'NAGTURE'.slice(0, Math.max(0, Math.ceil(buildProgress * 14) - 6))}
                      <span className="typewriter-cursor">▋</span>
                    </span>
                  </>
                ) : (
                  <>
                    <span>WASTAV</span>
                    <span>NAGTURE</span>
                  </>
                )}
              </h1>
              <div className="hero-subtitle-tag">
                AI &amp; DATA SCIENCE ENGINEER &amp; 3D WEB BUILDER
              </div>
              <p className="hero-bio-paragraph">
                Designing autonomous intelligence, neural systems, and spatial 3D computing experiences.
                Turning complex models into code that ships.
              </p>
              <div className="hero-left-actions">
                <a
                  href="#contact"
                  className={`hero-cta-btn ${buildStep === 2 ? 'is-expanding' : ''}`}
                  data-agent-target="CTA // Let's Work"
                >
                  LET'S WORK <Arrow diagonal />
                </a>
                <a href="#work" className="hero-secondary-btn">
                  SELECTED BUILDS ↓
                </a>
              </div>
            </div>

            {/* CENTER CUTOUT LAYER (z-20): Centered Portrait in Front of Giant PORTFOLIO */}
            <div
              className={`hero-center-col ${buildStep >= 1 ? 'is-visible' : 'is-hidden-init'}`}
              ref={portraitRef}
              data-agent-target="Hero Portrait // Cutout"
            >
              <div
                className="portrait-stage"
                aria-label="Wastav Nagture Portrait"
                style={{
                  clipPath:
                    buildStep === 1
                      ? `inset(-120px 0 ${Math.max(0, (1 - buildProgress) * 100)}% 0)`
                      : buildStep === 0
                      ? 'inset(0 0 100% 0)'
                      : 'none'
                }}
              >
                <img
                  className="portrait-image"
                  src="/profile.png"
                  alt="Portrait of Wastav Nagture wearing a black button-down shirt"
                />
              </div>
            </div>

            {/* RIGHT COLUMN (z-30, Right-Aligned): Stacked Editorial Telemetry Counters */}
            <div
              className={`hero-right-col ${buildStep >= 3 ? 'is-visible' : 'is-hidden-init'}`}
              ref={rightColRef}
              data-agent-target="Telemetry Counters // 05 Prod"
            >
              <div className="telemetry-item">
                <div className="telemetry-number">
                  {buildStep === 3
                    ? Math.round(buildProgress * 5).toString().padStart(2, '0')
                    : buildStep < 3
                    ? '00'
                    : '05'}
                </div>
                <div className="telemetry-label">LIVE PRODUCTION DEPLOYMENTS</div>
              </div>

              <div className="telemetry-divider" />

              <div className="telemetry-item">
                <div className="telemetry-number">
                  {buildStep === 3
                    ? `${Math.round(buildProgress * 40)}K+`
                    : buildStep < 3
                    ? '0K'
                    : '40K+'}
                </div>
                <div className="telemetry-label">WEBGL PARTICLES AT 60 FPS</div>
              </div>

              <div className="telemetry-divider" />

              <div className="telemetry-item">
                <div className="telemetry-number">
                  {buildStep === 3
                    ? Math.round(buildProgress * 21).toString().padStart(2, '0')
                    : buildStep < 3
                    ? '00'
                    : '21'}
                </div>
                <div className="telemetry-label">POINT MEDIAPIPE HAND TRACKING</div>
              </div>

              <div className="hero-social-pills-right">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hero-mini-pill">
                  <span>GH</span> github.com/{GITHUB_USER} ↗
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hero-mini-pill">
                  <span>in</span> linkedin.com/in/wastav-nagture ↗
                </a>
              </div>
            </div>
          </div>

          <div className="hero-bottomline">
            <span>
              SCROLL TO EXPLORE <b>↓</b>
            </span>
            <span>
              ENGINEERED WITH CURIOSITY <i>✳</i>
            </span>
            <span>01 — 05 FLAGSHIPS</span>
          </div>
        </section>

        {/* The Short Version Manifesto */}
        <section className="intro-strip section-shell">
          <div className="intro-label">[ THE SHORT VERSION ]</div>
          <p>
            I build <em>intelligent systems</em>, immersive 3D interfaces and useful digital experiences. From AI
            agent orchestrators to real-time WebGL engines, I turn ambitious ideas into code that ships.
          </p>
          <div className="intro-signature">
            WASTAV <span>✳</span> NAGTURE
          </div>
        </section>

        {/* 01 // FEATURED PROJECTS MATRIX ('WORK THAT SHIPS.') */}
        <section className="work-section section-shell" id="work">
          <div className="section-kicker">
            <span>01 // SELECTED WORK</span>
            <span className="kicker-line" />
            <span>2024 — 2026</span>
          </div>
          <div className="section-heading-row">
            <h2>
              <span>WORK THAT</span>
              <br />
              <span className="heading-highlight">SHIPS.</span>
            </h2>
            <div className="section-aside">
              FIVE FLAGSHIP BUILDS.
              <br />
              REAL LINKS. REAL CODE.
              <br />
              <small>MOVE THROUGH THE SYSTEM ↓</small>
            </div>
          </div>

          {/* 2-Column Architectural Bento Grid with Corner Crosshairs */}
          <div className="projects-grid">
            {PROJECTS.map((project, index) => (
              <div
                key={project.number}
                ref={node => {
                  projectRefs.current[index] = node;
                }}
                data-project={project.number}
              >
                <ProjectCard
                  project={project}
                  index={index}
                  githubUrl={
                    project.number === '02'
                      ? agentRepoUrl || 'https://github.com/wastavnagture-irl/agentic-ai-command-center'
                      : project.github
                  }
                  isUnlocked={unlocked.includes(project.number)}
                />
              </div>
            ))}
          </div>
        </section>

        {/* 02 // GITHUB REPOSITORY & SOURCE CODE ARCHIVE */}
        <RepositoryArchive />

        {/* 03 // ENGINEERING ARSENAL ('NOT JUST CODE. CODE THAT SHIPS.') */}
        <section className="arsenal-section section-shell" id="arsenal">
          {/* Infinite Scrolling Ticker */}
          <div className="marquee-wrap">
            <div className="marquee-track">
              {Array.from({ length: 2 }).map((_, index) => (
                <div className="marquee-content" key={index}>
                  PYTHON <i>✳</i> C++ <i>✳</i> JAVASCRIPT <i>✳</i> REACT <i>✳</i> THREE.JS <i>✳</i> MEDIAPIPE <i>✳</i>{' '}
                  LANGGRAPH <i>✳</i> GEMINI API <i>✳</i> WEBGL <i>✳</i> VITE <i>✳</i> TAILWIND CSS <i>✳</i> GIT <i>✳</i>{' '}
                  GITHUB <i>✳</i> VERCEL <i>✳</i>
                </div>
              ))}
            </div>
          </div>

          <div className="section-kicker">
            <span>03 // ENGINEERING ARSENAL</span>
            <span className="kicker-line" />
            <span>TOOLS OF THE TRADE</span>
          </div>
          <div className="section-heading-row arsenal-heading">
            <h2>
              <span>NOT JUST CODE.</span>
              <br />
              <span className="heading-highlight">CODE THAT SHIPS.</span>
            </h2>
            <div className="section-aside">
              A CONSTANTLY EXPANDING
              <br />
              TOOLKIT FOR MAKING
              <br />
              AMBITIOUS IDEAS REAL.
            </div>
          </div>

          <div className="arsenal-grid">
            <div className="education-card">
              <div className="education-kicker">ACADEMICS // 2025 — PRESENT</div>
              <div className="education-icon">∑</div>
              <div className="education-degree">
                B.TECH IN
                <br />
                <span>
                  ARTIFICIAL INTELLIGENCE
                  <br />
                  &amp; DATA SCIENCE
                </span>
              </div>
              <div className="education-bottom">
                <span>PRIYADARSHINI COLLEGE OF ENGINEERING</span>
                <span>NAGPUR, INDIA</span>
              </div>
            </div>

            <div className="capabilities">
              <div className="capability-row">
                <span className="capability-label">01 / LANGUAGES</span>
                <div className="capability-items">
                  {['Python', 'C++', 'JavaScript', 'HTML / CSS'].map(x => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
              <div className="capability-row">
                <span className="capability-label">02 / 3D &amp; FRONTEND</span>
                <div className="capability-items">
                  {['React', 'Three.js', 'WebGL', 'MediaPipe', 'Tailwind CSS'].map(x => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
              <div className="capability-row">
                <span className="capability-label">03 / AI &amp; AGENTS</span>
                <div className="capability-items">
                  {['Gemini API', 'LangGraph', 'Lovable AI'].map(x => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
              <div className="capability-row">
                <span className="capability-label">04 / CLOUD &amp; TOOLS</span>
                <div className="capability-items">
                  {['Git', 'GitHub', 'Vercel', 'Netlify', 'Google Cloud', 'VS Code'].map(x => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 // FOOTER & SOCIAL COMMAND DOCK ('LET'S BUILD THE IMPOSSIBLE.') */}
        <footer className="contact-section section-shell" id="contact">
          <div className="section-kicker">
            <span>04 // OPEN CHANNEL</span>
            <span className="kicker-line" />
            <span>END / BEGIN</span>
          </div>

          <div className="contact-status">
            <span className="status-pulse" /> AVAILABLE FOR AI &amp; FULL-STACK ROLES / COLLABORATIONS
          </div>

          <h2>
            <span>LET'S BUILD</span>
            <br />
            <span className="heading-highlight">THE IMPOSSIBLE.</span>
          </h2>

          <div className="contact-bottom">
            <div className="contact-left">
              <div className="contact-invite">
                HAVE AN AMBITIOUS PROJECT WORTH SHIPPING?
                <span>Open a channel. Let's engineer something extraordinary together.</span>
              </div>
              <div className="contact-primary-links">
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                  CONNECT ON LINKEDIN ↗
                </a>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  OPEN GITHUB PROFILE ↗
                </a>
              </div>
            </div>

            <div className="contact-links">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                LINKEDIN <Arrow diagonal />
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                GITHUB (@{GITHUB_USER}) <Arrow diagonal />
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                INSTAGRAM ({INSTAGRAM_HANDLE}) <Arrow diagonal />
              </a>
            </div>
          </div>

          <div className="footer-line">
            <span>© 2026 WASTAV NAGTURE</span>
            <span className="footer-origin">DESIGNED IN NAGPUR / BUILT FOR EVERYWHERE</span>
            <a href="#top">BACK TO TOP ↑</a>
          </div>
        </footer>
      </main>

      {/* Persistent Floating 8-Agent Controller Dock (Sleek Centered Pill Only) */}
      <div className="agents-dock">
        <span className="dock-pulse" /> <strong>8 AGENTS LIVE</strong>
        <span className="dock-divider">|</span>
        <span>AGENTS {agentsOn ? 'ON' : 'OFF'}</span>
        <button
          className={`agent-switch ${agentsOn ? 'on' : ''}`}
          onClick={() => setAgentsOn(value => !value)}
          aria-label={agentsOn ? 'Turn AI cursors off' : 'Turn AI cursors on'}
          aria-pressed={agentsOn}
        >
          <i />
        </button>
        <span className="dock-divider">|</span>
        <button
          className="replay-build-btn"
          onClick={triggerReplayBuild}
          title="Replay live 4-stage UI assembly sequence"
        >
          ↻ REPLAY BUILD
        </button>
      </div>
    </div>
  );
}

export default App;
