import { CheckCircle2, Download, ExternalLink, FileText } from 'lucide-react';
import { CONTACT_EMAIL } from '../config';
import '../styles/projects-tabs.css';

export default function ResumeTab() {
  return (
    <div className="v22-resume-hub-grid">
      <section className="v22-bento-card v22-resume-details-card" aria-labelledby="resume-heading">
        <div>
          <div className="v22-card-head">
            <span className="v22-card-tag">
              <FileText size={13} aria-hidden="true" />
              <span>OFFICIAL RESUME // 2026 ATS</span>
            </span>
            <span className="v22-card-pill-accent">PDF 141 KB</span>
          </div>

          <h2 id="resume-heading" className="v22-hero-name" style={{ fontSize: '28px' }}>
            Curriculum Vitae &amp; <span>ATS Resume</span>
          </h2>

          <p className="v22-hero-bio" style={{ marginTop: '10px' }}>
            Engineered with clear semantic sections, ATS-compatible headings, complete benchmarks for
            autonomous multi-agent systems, WebGL shaders, and academic credentials. Direct contact:{' '}
            <strong>{CONTACT_EMAIL}</strong>.
          </p>

          <div className="v22-resume-feature-list">
            <div className="v22-resume-feature-item">
              <CheckCircle2 size={14} color="#046c4e" aria-hidden="true" />
              <span>ATS-Scored for AI &amp; Full-Stack Software Engineering</span>
            </div>
            <div className="v22-resume-feature-item">
              <CheckCircle2 size={14} color="#046c4e" aria-hidden="true" />
              <span>Verified Links to Live Deployments &amp; GitHub Repos</span>
            </div>
            <div className="v22-resume-feature-item">
              <CheckCircle2 size={14} color="#046c4e" aria-hidden="true" />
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
          >
            <Download size={14} aria-hidden="true" />
            <span>Download Resume (PDF)</span>
          </a>

          <a
            href="/Wastav_Nagture_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="v22-btn-mint"
          >
            <ExternalLink size={14} aria-hidden="true" />
            <span>Open PDF in New Window</span>
          </a>
        </div>
      </section>

      <div className="v22-bento-card v22-resume-preview-frame-card">
        <iframe
          src="/Wastav_Nagture_Resume.pdf#toolbar=0&navpanes=0"
          title="Wastav Nagture Resume PDF Preview"
          className="v22-pdf-iframe"
          loading="lazy"
        />
      </div>
    </div>
  );
}
