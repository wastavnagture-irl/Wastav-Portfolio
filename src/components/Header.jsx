import { FileText, Minimize2 } from 'lucide-react';
import { CONTACT_EMAIL, GITHUB_URL, GITHUB_USER, LINKEDIN_URL } from '../config';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';
import ClockBadge from './ClockBadge';

const TAB_BREADCRUMBS = {
  overview: '01 // OVERVIEW HUB',
  projects: '02 // FEATURED BENTO & GITHUB SYNC',
  skills: '03 // SKILLS & TELEMETRY',
  vault: '04 // GITHUB CODE VAULT',
  resume: '05 // ATS RESUME PDF'
};

export default function Header({ activeTab, onMinimize }) {
  return (
    <header className="v22-os-header">
      <div className="os-header-left">
        <div className="os-brand-logo">
          <span className="os-brand-badge" aria-hidden="true">⚡</span>
          <span>WASTAV // OS</span>
        </div>
        <div className="os-status-pill">
          <span className="gate-status-dot" aria-hidden="true" />
          <span>SPATIAL WORKSPACE ACTIVE</span>
        </div>
      </div>

      <div className="os-header-center" aria-live="polite">
        <span>WORKSPACE</span>
        <span aria-hidden="true">/</span>
        <strong>{TAB_BREADCRUMBS[activeTab] || TAB_BREADCRUMBS.overview}</strong>
      </div>

      <div className="os-header-right">
        <ClockBadge />

        <a
          href="/Wastav_Nagture_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          download="Wastav_Nagture_Resume.pdf"
          className="os-action-pill"
          title="Download Official ATS Resume PDF"
        >
          <FileText size={12} aria-hidden="true" />
          <span>ATS RESUME ↓</span>
        </a>

        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="os-icon-pill"
          aria-label={`Send Email to ${CONTACT_EMAIL}`}
          title={`Send Email to ${CONTACT_EMAIL}`}
        >
          <MailIcon size={14} />
        </a>

        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="os-icon-pill"
          aria-label={`GitHub Profile @${GITHUB_USER}`}
          title={`GitHub: @${GITHUB_USER}`}
        >
          <GithubIcon size={14} />
        </a>

        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="os-icon-pill"
          aria-label="LinkedIn Profile"
          title="LinkedIn Profile"
        >
          <LinkedinIcon size={14} />
        </a>

        <button
          type="button"
          className="os-icon-pill"
          onClick={onMinimize}
          title="Minimize to Entry Gate"
          aria-label="Minimize Workspace"
        >
          <Minimize2 size={13} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
