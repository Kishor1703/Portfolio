import { ABOUT_TAGS, EXPERTISE, SKILLS } from "../portfolioData";
import { FadeSection, SectionHeading } from "../portfolioComponents";
import Icon from "../Icon";

export default function AboutSection() {
  return (
    <section id="About" className="section-pad container">
      <SectionHeading eyebrow="About Me" lead="Who Am" accent="I?" />

      <div className="about-grid">
        <FadeSection>
          <div className="glass-card about-card">
            <div className="card-emoji"><Icon name="rocket" /></div>
            <h3 className="card-title"><span className="grad-text2">My Story</span></h3>
            <p className="about-lead">
              Computer Science graduate (2025) working as a Freelance Full Stack Developer at Txtilpros. Experienced in building business web and Flutter mobile applications, integrating REST APIs, and working directly with clients from requirements through testing and deployment.
            </p>
            <p>Seeking an entry-level Software / DevOps Engineer role.</p>
            <div className="chip-row">
              {ABOUT_TAGS.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        </FadeSection>

        <FadeSection style={{ transitionDelay: "0.12s" }}>
          <div className="glass-card about-card">
            <h3 className="card-title"><span className="grad-text2">Core Competencies</span></h3>
            <ul className="competency-list">
              {SKILLS.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </FadeSection>
      </div>

      <h3 className="sub-heading">My Expertise</h3>
      <div className="skill-grid">
        {EXPERTISE.map((item, index) => (
          <FadeSection key={item.title} style={{ transitionDelay: `${(index % 4) * 0.08}s` }}>
            <div className="glass-card skill-card" data-tilt>
              <span className="skill-icon"><Icon name={item.icon} /></span>
              <h4>{item.title}</h4>
              <div className="chip-row">
                {item.tech.map((tech) => (
                  <span key={tech} className="tag">{tech}</span>
                ))}
              </div>
            </div>
          </FadeSection>
        ))}
      </div>
    </section>
  );
}
