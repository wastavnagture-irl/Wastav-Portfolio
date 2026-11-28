import { useEffect, useRef } from 'react';
import { Code2, ExternalLink, X } from 'lucide-react';

export default function ProjectDeepDiveModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const prevFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="v22-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="v22-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="deepdive-title"
      >
        <div className="v22-card-head">
          <span className="v22-project-num">
            {project.number} // {project.categoryLabel}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="os-icon-pill"
            onClick={onClose}
            aria-label="Close architecture deep dive"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <h2 id="deepdive-title" className="v22-project-title" style={{ fontSize: '24px' }}>
          {project.title}
        </h2>
        <p className="v22-project-subtitle">{project.subtitle}</p>

        <div className="v22-breakdown-box">
          <div>
            <div className="v22-breakdown-label">PROBLEM / CONCEPT</div>
            <p className="v22-breakdown-text">{project.concept}</p>
          </div>
          <div>
            <div className="v22-breakdown-label">SOLUTION &amp; ARCHITECTURE</div>
            <p className="v22-breakdown-text">{project.solution}</p>
          </div>
        </div>

        <div className="v22-project-stack">
          {project.stack.map((tech) => (
            <span key={tech} className="v22-stack-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="v22-project-actions">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="v22-proj-btn-live"
            >
              <span>Live Demo</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="v22-proj-btn-src"
          >
            <Code2 size={12} aria-hidden="true" />
            <span>GitHub Repo</span>
          </a>
        </div>
      </div>
    </div>
  );
}
