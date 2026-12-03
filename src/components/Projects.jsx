import { projectsList } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects Showcase</h2>
      <div className="projects-grid">
        {projectsList.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            <div className="skill-tags">
              {project.techStack.map((tech, index) => (
                <span key={index} className="tag">{tech}</span>
              ))}
            </div>
            <div className="project-links">
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn"
                >
                  GitHub Repo
                </a>
              )}
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn demo"
                >
                  Live Demo
                </a>
              )}
              {project.figmaLink && (
                <a
                  href={project.figmaLink}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn figma"
                >
                  Figma Design
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}