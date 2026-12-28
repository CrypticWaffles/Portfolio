import { projects } from '../data';

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <h2 className="section-label">Projects</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <article
              key={project.title}
              className={`project-card${project.featured ? ' project-card--featured' : ''}`}
            >
              {project.image && (
                <div className="project-img-wrap">
                  <img src={project.image} alt={`${project.title} screenshot`} className="project-img" />
                </div>
              )}
              <div className="project-top">
                <div className="project-title-row">
                  <h3 className="project-title">{project.title}</h3>
                  {project.status && (
                    <span className="project-badge">{project.status}</span>
                  )}
                </div>
                <p className="project-description">{project.description}</p>
                {project.highlights && (
                  <ul className="project-highlights">
                    {project.highlights.map(h => <li key={h}>{h}</li>)}
                  </ul>
                )}
              </div>
              <div className="project-bottom">
                <div className="project-tech">
                  {project.tech.map(t => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      GitHub <ExternalIcon />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Live Demo <ExternalIcon />
                    </a>
                  )}
                  {project.presentation && (
                    <a
                      href={project.presentation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Presentation <ExternalIcon />
                    </a>
                  )}
                </div>
                {project.demoNote && (
                  <p className="project-note">{project.demoNote}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
