import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  MapPin,
  Sparkles
} from 'lucide-react';
import { CONTACT_EMAIL, GITHUB_URL, GITHUB_USER, LINKEDIN_URL } from '../config';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';

export default function OverviewBento({ onExploreProjects }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CONTACT_EMAIL).catch(() => {});
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  return (
    <div className="v22-overview-grid">
      {/* 1. Hero Profile Card */}
      <section className="v22-bento-card v22-hero-card" aria-labelledby="hero-heading">
        <div className="v22-hero-text-content">
          <div className="v22-hero-badge">
            <span className="live-dot" aria-hidden="true" />
            <span>AI &amp; Data Science Engineer</span>
          </div>

          <h1 id="hero-heading" className="v22-hero-name">
            Wastav Kishor <span>Nagture</span>
          </h1>

          <p className="v22-hero-bio">
            Designing autonomous intelligence, neural systems, and spatial 3D computing experiences.
            Turning complex models into code that ships.
          </p>

          <div className="v22-hero-actions">
            <button type="button" onClick={onExploreProjects} className="v22-btn-dark">
              <span>Explore Builds</span>
              <ArrowRight size={13} aria-hidden="true" />
            </button>
            <a
              href="/Wastav_Nagture_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Wastav_Nagture_Resume.pdf"
              className="v22-btn-mint"
            >
              <Download size={13} aria-hidden="true" />
              <span>Download Resume ↓</span>
            </a>
          </div>
        </div>

        <div className="v22-hero-portrait-stage" aria-hidden="true">
          <picture>
            <source srcSet="/profile.webp" type="image/webp" />
            <img
              src="/profile.png"
              alt=""
              width={480}
              height={433}
              fetchPriority="high"
              decoding="sync"
              className="v22-hero-portrait-img"
            />
          </picture>
        </div>
      </section>

      {/* 2. Metric Card 1 */}
      <article className="v22-bento-card v22-metric-card">
        <div className="v22-card-head">
          <span className="v22-card-tag">
            <Activity size={13} aria-hidden="true" />
            <span>WEBGL BUFFER TELEMETRY // 01</span>
          </span>
          <span className="v22-card-pill-accent">OPTIMIZED BUFFER</span>
        </div>

        <div>
          <div className="v22-metric-big-num">
            40,000<span>+</span>
          </div>
          <div className="v22-metric-label">Optimized Particle Buffer Geometry</div>
        </div>

        <div className="v22-metric-subline">
          <CheckCircle2 size={12} color="#046c4e" aria-hidden="true" />
          <span>60 FPS Target · Instanced BufferGeometry on Standard GPUs</span>
        </div>
      </article>

      {/* 3. Metric Card 2 */}
      <article className="v22-bento-card v22-metric-card">
        <div className="v22-card-head">
          <span className="v22-card-tag">
            <Cpu size={13} aria-hidden="true" />
            <span>COMPUTER VISION INFERENCE // 02</span>
          </span>
          <span className="v22-card-pill-accent">CV PIPELINE</span>
        </div>

        <div>
          <div className="v22-metric-big-num">
            21<span>-Point</span>
          </div>
          <div className="v22-metric-label">Dual-Hand MediaPipe Landmark Detection</div>
        </div>

        <div className="v22-metric-subline">
          <CheckCircle2 size={12} color="#046c4e" aria-hidden="true" />
          <span>Sub-16ms Frame Latency · Real-Time Gesture Tracking</span>
        </div>
      </article>

      {/* 4. Featured Spotlight Card */}
      <article className="v22-bento-card v22-spotlight-card">
        <div>
          <div className="v22-card-head">
            <span className="v22-card-tag">
              <Sparkles size={13} aria-hidden="true" />
              <span>FLAGSHIP SPOTLIGHT // 01</span>
            </span>
            <span className="v22-card-pill-accent">LIVE BUILD</span>
          </div>

          <h2 className="v22-spotlight-title">3D Gesture Particle Universe</h2>

          <p className="v22-spotlight-desc">
            Optimized 40K particle simulation using Three.js BufferGeometry with dual-hand 21-point
            MediaPipe tracking for real-time Heart morphing and shockwave kinematics.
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
            <ExternalLink size={11} aria-hidden="true" />
          </a>
        </div>
      </article>

      {/* 5. Location, Academic & Contact Card */}
      <article className="v22-bento-card v22-telemetry-card">
        <div className="v22-card-head">
          <span className="v22-card-tag">
            <MapPin size={13} aria-hidden="true" />
            <span>BASE &amp; DIRECT CONTACT</span>
          </span>
          <span className="v22-card-pill-accent">AVAILABLE</span>
        </div>

        <div className="v22-location-block">
          <div className="v22-location-row">
            <MapPin size={14} color="#046c4e" aria-hidden="true" />
            <span>Nagpur, IN (21°08&apos; N / 79°05&apos; E)</span>
          </div>
          <div className="v22-location-sub">
            PCE — B.Tech in Artificial Intelligence &amp; Data Science
          </div>
        </div>

        <div className="v22-email-box">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="v22-email-link"
            title={`Send Email to ${CONTACT_EMAIL}`}
          >
            <MailIcon size={13} />
            <span>{CONTACT_EMAIL}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className={`v22-email-copy-btn ${copiedEmail ? 'is-copied' : ''}`}
            aria-label={copiedEmail ? 'Email copied to clipboard' : 'Copy email to clipboard'}
          >
            {copiedEmail ? (
              <>
                <Check size={11} aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={11} aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div role="status" aria-live="polite" className="skip-to-main" style={{ position: 'static', clip: 'rect(0,0,0,0)', height: 1, overflow: 'hidden', width: 1, padding: 0 }}>
          {copiedEmail ? 'Email address copied to clipboard' : ''}
        </div>

        <div className="v22-social-pills-row">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="v22-social-icon-btn"
            title={`GitHub Profile: @${GITHUB_USER}`}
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
          <a href={`mailto:${CONTACT_EMAIL}`} className="v22-social-icon-btn" title="Send Email">
            <MailIcon size={13} />
            <span>Email</span>
          </a>
        </div>
      </article>
    </div>
  );
}
