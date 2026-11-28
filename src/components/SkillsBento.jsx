import { Award, Cpu, Globe, GraduationCap, Terminal } from 'lucide-react';
import '../styles/projects-tabs.css';

const SKILL_GROUPS = [
  {
    title: '01 / PROGRAMMING LANGUAGES',
    emerald: true,
    items: ['Python', 'C++', 'JavaScript (ES6+)', 'TypeScript', 'HTML5 / CSS3']
  },
  {
    title: '02 / 3D & FRONTEND COMPUTING',
    emerald: false,
    items: [
      'React 19',
      'Three.js',
      'React Three Fiber',
      'WebGL Shaders',
      'MediaPipe CV',
      'Tailwind CSS',
      'Framer Motion'
    ]
  },
  {
    title: '03 / AUTONOMOUS AI & AGENTS',
    emerald: true,
    items: ['Gemini 2.5 API', 'LangGraph', 'Multi-Agent Routers', 'Computer Vision', 'Lovable AI']
  },
  {
    title: '04 / CLOUD & DEPLOYMENT',
    emerald: false,
    items: ['Git & GitHub', 'Vercel Edge', 'Netlify', 'Google Cloud', 'Vite']
  }
];

const CERTIFICATIONS = [
  { icon: Award, title: 'Adobe & UNICEF', sub: 'Design Fundamentals with AI' },
  { icon: Terminal, title: 'Techfest IIT Bombay', sub: 'Nagpur Zonals Participant' },
  { icon: Globe, title: 'Google Developer Groups (GDG)', sub: 'DevFest Nagpur — AI & Cloud' }
];

export default function SkillsBento() {
  return (
    <div className="v22-skills-grid">
      <section className="v22-bento-card v22-skills-arsenal-card" aria-labelledby="skills-heading">
        <div className="v22-card-head">
          <h2 id="skills-heading" className="v22-card-tag">
            <Cpu size={13} aria-hidden="true" />
            <span>CORE ARSENAL // PRODUCTION READY</span>
          </h2>
          <span className="v22-card-pill-accent">2026 STACK</span>
        </div>

        {SKILL_GROUPS.map((group) => (
          <div key={group.title} className="v22-skill-category">
            <div className="v22-skill-cat-title">{group.title}</div>
            <div className="v22-skill-pills-row">
              {group.items.map((item) => (
                <span
                  key={item}
                  className={`v22-skill-pill-frosted ${
                    group.emerald ? 'v22-skill-pill-emerald' : ''
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <article className="v22-bento-card">
        <div className="v22-card-head">
          <span className="v22-card-tag">
            <GraduationCap size={13} aria-hidden="true" />
            <span>ACADEMICS // 2025 — PRESENT</span>
          </span>
          <span className="v22-card-pill-accent">B.TECH AI &amp; DS</span>
        </div>

        <h3 className="v22-edu-degree">
          B.Tech in <span>Artificial Intelligence &amp; Data Science</span>
        </h3>
        <div className="v22-edu-school">
          Priyadarshini College of Engineering · Nagpur, India
        </div>
        <p className="v22-edu-desc">
          Rigorous academic foundation in deep learning models, statistical machine learning,
          computational geometry, and high-performance WebGL graphics rendering.
        </p>
      </article>

      <article className="v22-bento-card">
        <div className="v22-card-head">
          <span className="v22-card-tag">
            <Award size={13} aria-hidden="true" />
            <span>CERTIFICATIONS &amp; HACKATHONS</span>
          </span>
          <span className="v22-card-pill-accent">VERIFIED</span>
        </div>

        <div className="v22-cert-list">
          {CERTIFICATIONS.map((cert) => {
            const Icon = cert.icon;
            return (
              <div key={cert.title} className="v22-cert-item">
                <Icon size={16} className="v22-cert-icon" aria-hidden="true" />
                <div>
                  <div className="v22-cert-title">{cert.title}</div>
                  <div className="v22-cert-sub">{cert.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </article>
    </div>
  );
}
