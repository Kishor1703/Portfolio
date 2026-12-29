import { PROJECTS } from "../portfolioData";
import { FadeSection, SectionHeading } from "../portfolioComponents";
import ProjectCover from "./ProjectCover";
import SocialIcon from "./SocialIcon";
import Icon from "../Icon";

export default function ProjectsSection() {
  return (
    <section id="Projects" className="section-pad container">
      <SectionHeading eyebrow="Work" lead="My" accent="Projects" />

      <div className="projects-grid">
        {PROJECTS.map((project, index) => (
          <FadeSection key={project.title} style={{ transitionDelay: `${(index % 2) * 0.12}s` }}>
            <article className="glass-card project-card" data-tilt>
              <div className="project-media">
                <ProjectCover project={project} />
                <span className="project-icon"><Icon name={project.icon} /></span>
              </div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="chip-row">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="glow-btn btn-sm" aria-label={`${project.title}: live demo`}>
                      Live Demo ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="outline-btn btn-sm" aria-label={`${project.title}: GitHub repository`}>
                      <SocialIcon name="GitHub" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          </FadeSection>
        ))}
      </div>
    </section>
  );
}
