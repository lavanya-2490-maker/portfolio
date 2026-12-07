import { useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Eye,
  FolderGit2,
  Github,
  Languages,
  LineChart,
  X,
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Projects.css';

function ProjectArtwork({ theme }) {
  if (theme === 'churn') {
    return (
      <div className="project-art project-art--churn" aria-hidden="true">
        <div className="project-art__glow" />
        <div className="project-art__badge">
          <LineChart size={16} />
          <span>SHAP Explainability</span>
        </div>
        <div className="project-art__bars">
          <div className="project-art__bar-row">
            <span>Contract</span>
            <span className="project-art__bar" style={{ width: '82%' }} />
          </div>
          <div className="project-art__bar-row">
            <span>Tenure</span>
            <span className="project-art__bar" style={{ width: '68%' }} />
          </div>
          <div className="project-art__bar-row">
            <span>Charges</span>
            <span className="project-art__bar" style={{ width: '54%' }} />
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'library') {
    return (
      <div className="project-art project-art--library" aria-hidden="true">
        <div className="project-art__glow" />
        <div className="project-art__badge">
          <BookOpen size={16} />
          <span>CSV + CRUD Engine</span>
        </div>
        <div className="project-art__code">
          <span>class LibrarySystem:</span>
          <span>&nbsp;&nbsp;def issue_book(id, member):</span>
          <span>&nbsp;&nbsp;&nbsp;&nbsp;return &quot;Updated ✓&quot;</span>
        </div>
      </div>
    );
  }

  if (theme === 'translator') {
    return (
      <div className="project-art project-art--translator" aria-hidden="true">
        <div className="project-art__glow" />
        <div className="project-art__badge">
          <Languages size={16} />
          <span>Multi-Language UI</span>
        </div>
        <div className="project-art__translate-box">
          <span className="project-art__lang-chip">EN → TE / HI / FR</span>
          <p>&quot;Hello World&quot; ⇄ &quot;నమస్కారం&quot;</p>
        </div>
      </div>
    );
  }

  return (
    <div className="project-art project-art--analytics" aria-hidden="true">
      <div className="project-art__glow" />
      <div className="project-art__badge">
        <BarChart3 size={16} />
        <span>MySQL Query Insights</span>
      </div>
      <div className="project-art__code">
        <span>SELECT segment, SUM(revenue)</span>
        <span>FROM sales_metrics</span>
        <span>GROUP BY segment ORDER BY 2 DESC;</span>
      </div>
    </div>
  );
}

export default function Projects() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [selectedProject, setSelectedProject] = useState(null);
  const [repoNoticeProject, setRepoNoticeProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setRepoNoticeProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleGithubClick = (project) => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
    } else {
      setRepoNoticeProject(project);
    }
  };

  return (
    <section id="projects" className="section projects" ref={sectionRef}>
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <FolderGit2 size={14} />
            Featured Projects
          </span>
          <h2 className="section-title">
            Projects Built With <span className="gradient-text">Purpose &amp; Precision</span>
          </h2>
          <p className="section-subtitle">
            Real-world machine learning, Python software engineering, and SQL analytics applications.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card glass-card">
              <ProjectArtwork theme={project.visualTheme} />

              <div className="project-card__body">
                <div className="project-card__meta-row">
                  <span className="project-card__category">{project.category}</span>
                  <span
                    className={`project-card__status ${
                      project.isCompleted ? 'is-completed' : 'is-progress'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.shortDescription}</p>

                <div className="project-card__tech">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-card__tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <button
                    type="button"
                    className="btn btn-primary project-card__btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Eye size={16} />
                    <span>View Project</span>
                  </button>

                  {project.githubUrl ? (
                    <button
                      type="button"
                      className="btn btn-secondary project-card__btn"
                      onClick={() => handleGithubClick(project)}
                    >
                      <Github size={16} />
                      <span>GitHub</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-secondary project-card__btn"
                      onClick={() => handleGithubClick(project)}
                    >
                      <Github size={16} />
                      <span>{project.isCompleted ? 'Link GitHub' : 'Upload Soon'}</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              <X size={20} />
            </button>

            <span className="project-card__category">{selectedProject.category}</span>
            <h3 id="project-modal-title" className="modal-title">
              {selectedProject.title}
            </h3>
            <p className="modal-desc">{selectedProject.fullDescription}</p>

            <h4 className="modal-subheading">Key Implementation Highlights</h4>
            <ul className="modal-list">
              {selectedProject.highlights.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={16} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <h4 className="modal-subheading">Technologies Used</h4>
            <div className="project-card__tech" style={{ marginBottom: '1.5rem' }}>
              {selectedProject.technologies.map((tech) => (
                <span key={tech} className="project-card__tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="modal-actions">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink size={16} />
                  <span>Live Demo</span>
                </a>
              )}
              {selectedProject.githubUrl ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <Github size={16} />
                  <span>Open GitHub Repository</span>
                </a>
              ) : (
                <span className="modal-note" style={{ marginBottom: 0 }}>
                  Status: <strong>{selectedProject.status}</strong> — repository upload coming soon.
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {repoNoticeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="repo-notice-title"
          onClick={() => setRepoNoticeProject(null)}
        >
          <div className="modal-panel modal-panel--compact" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close notice"
              onClick={() => setRepoNoticeProject(null)}
            >
              <X size={20} />
            </button>

            <h3 id="repo-notice-title" className="modal-title">
              GitHub Repository Placeholder
            </h3>
            <p className="modal-desc">
              No repository URL has been linked yet for{' '}
              <strong>{repoNoticeProject.title}</strong>.
            </p>
            <p className="modal-note">
              Once you push this project to GitHub, open{' '}
              <code>src/data/portfolioData.js</code> and replace{' '}
              <code>githubUrl: null</code> with your actual repository URL.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setRepoNoticeProject(null)}
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
