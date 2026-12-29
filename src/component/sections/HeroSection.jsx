import { useEffect, useState } from "react";
import { HERO_ROLES, PROFILE_IMAGE } from "../portfolioData";
import SocialIcon from "./SocialIcon";

const BADGES = [
  { className: "badge-react", label: "⚛️ React" },
  { className: "badge-docker", label: "🐳 Docker" },
  { className: "badge-spring", label: "🍃 Spring" },
];

function TypedRole() {
  const [text, setText] = useState(HERO_ROLES[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let role = 0;
    let length = HERO_ROLES[0].length;
    let deleting = true;
    let timer = 0;

    const step = () => {
      length += deleting ? -1 : 1;
      setText(HERO_ROLES[role].slice(0, length));
      let delay = deleting ? 35 : 70;

      if (deleting && length === 0) {
        deleting = false;
        role = (role + 1) % HERO_ROLES.length;
        delay = 280;
      } else if (!deleting && length === HERO_ROLES[role].length) {
        deleting = true;
        delay = 2000;
      }
      timer = window.setTimeout(step, delay);
    };

    timer = window.setTimeout(step, 3200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <p className="hero-role" data-intro>
      <span className="sr-only">{HERO_ROLES.join(", ")}</span>
      <span aria-hidden="true">
        {text}
        <span className="caret" />
      </span>
    </p>
  );
}

export default function HeroSection({ downloadCV, openEmail, profileLinks, scrollToSection }) {
  return (
    <section id="Home" className="hero-section">
      <div className="hero-wrap">
        <div className="hero-copy">
          <div data-intro>
            <span className="status-badge">
              <span className="status-dot" />
              Open to opportunities
            </span>
          </div>

          <h1 className="hero-title" aria-label="Kishor Kumar S">
            <span className="title-mask" aria-hidden="true">
              {[..."Kishor"].map((char, index) => (
                <span key={index} className="hero-char">{char}</span>
              ))}
            </span>
            <span className="title-mask" aria-hidden="true">
              <span className="hero-line grad-text">Kumar S</span>
            </span>
          </h1>

          <TypedRole />

          <p className="hero-intro" data-intro>
            Motivated CS graduate skilled in Full Stack Development, Docker, CI/CD pipelines, and cloud deployment. Building scalable web apps and automating deployments with GitHub Actions.
          </p>

          <div className="hero-cta" data-intro>
            <button type="button" className="glow-btn" data-magnetic onClick={() => scrollToSection("Projects")}>
              View Projects
            </button>
            <button type="button" className="outline-btn" data-magnetic onClick={() => scrollToSection("Contact")}>
              Contact Me
            </button>
            <button type="button" className="text-btn" onClick={downloadCV}>
              Download CV ↓
            </button>
          </div>

          <div className="hero-socials" data-intro>
            {profileLinks.map((link) =>
              link.label === "Email" ? (
                <button key={link.label} type="button" onClick={openEmail} className="hero-social-chip" data-magnetic>
                  <SocialIcon name={link.label} />
                  {link.label}
                </button>
              ) : (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="hero-social-chip" data-magnetic>
                  <SocialIcon name={link.label} />
                  {link.label}
                </a>
              ),
            )}
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-portrait">
            <div className="orbit orbit-outer" />
            <div className="img-ring">
              <div className="img-ring-inner">
                <img
                  className="profile-img"
                  src={PROFILE_IMAGE}
                  alt="Kishor Kumar S"
                  width="639"
                  height="629"
                  fetchPriority="high"
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                    event.currentTarget.nextElementSibling.hidden = false;
                  }}
                />
                <div className="profile-fallback" hidden>👨‍💻</div>
              </div>
            </div>
            {BADGES.map((badge) => (
              <div key={badge.label} className={`hero-badge ${badge.className}`}>
                {badge.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
