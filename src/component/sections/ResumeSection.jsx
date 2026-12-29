import { EDUCATION, EXPERIENCE, TECHNICAL_SKILLS } from "../portfolioData";
import { FadeSection, SectionHeading } from "../portfolioComponents";

export default function ResumeSection() {
  return (
    <section id="Resume" className="section-pad section-tinted">
      <div className="container-inner">
        <SectionHeading eyebrow="Career" lead="My" accent="Resume" />

        <div className="resume-grid">
          <div>
            <h3 className="sub-heading">Experience</h3>
            <ol className="timeline">
              <li className="timeline-rail" aria-hidden="true" />
              {EXPERIENCE.map((experience) => (
                <li key={experience.role} className="timeline-item">
                  <span className="tl-dot" aria-hidden="true" />
                  <FadeSection>
                    <div className="glass-card timeline-card">
                      <span className="period">{experience.period}</span>
                      <h4>{experience.role}</h4>
                      <div className="company">{experience.company}</div>
                      <ul className="points">
                        {experience.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </FadeSection>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="sub-heading">Education</h3>
            <ol className="timeline">
              <li className="timeline-rail" aria-hidden="true" />
              {EDUCATION.map((education) => (
                <li key={education.degree} className="timeline-item">
                  <span className="tl-dot" aria-hidden="true" />
                  <FadeSection>
                    <div className="glass-card timeline-card">
                      <span className="period">{education.period}</span>
                      <h4>{education.degree}</h4>
                      <div className="company">{education.school}</div>
                      <div className="detail">{education.detail}</div>
                    </div>
                  </FadeSection>
                </li>
              ))}
            </ol>

            <FadeSection>
              <div className="glass-card timeline-card">
                <h4>Technical Skills</h4>
                <div className="chip-row">
                  {TECHNICAL_SKILLS.map((skill) => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                </div>
              </div>
            </FadeSection>
          </div>
        </div>
      </div>
    </section>
  );
}
