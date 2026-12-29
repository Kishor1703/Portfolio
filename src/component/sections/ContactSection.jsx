import { useState } from "react";
import { CONTACT_EMAIL, CONTACT_INFO, SOCIAL_LINKS } from "../portfolioData";
import { FadeSection, SectionHeading } from "../portfolioComponents";
import SocialIcon from "./SocialIcon";
import Icon from "../Icon";

// Entries without a value are hidden. Email falls back to the address used elsewhere on the site.
const DETAILS = CONTACT_INFO.map((info) =>
  info.label === "Email" && !info.val ? { ...info, val: CONTACT_EMAIL } : info,
).filter((info) => info.val);

const HREFS = { Email: "mailto:", Phone: "tel:" };

// There is no backend: the form prepares a message in the visitor's own email app.
function ContactForm() {
  const [draft, setDraft] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name").trim();
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`${data.get("message").trim()}\n\n${name}\n${data.get("email").trim()}`);
    setDraft({ gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=${subject}&body=${body}` });
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form className="glass-card contact-form-card" onSubmit={handleSubmit}>
      <div className="contact-form-grid">
        <label className="contact-field">
          <input name="name" type="text" autoComplete="name" placeholder=" " pattern=".*\S.*" required />
          <span>Your name</span>
        </label>
        <label className="contact-field">
          <input name="email" type="email" autoComplete="email" placeholder=" " required />
          <span>Your email</span>
        </label>
      </div>
      <label className="contact-field">
        <textarea name="message" rows="6" placeholder=" " required />
        <span>Message</span>
      </label>
      <button type="submit" className="glow-btn contact-submit-btn" data-magnetic>
        Send Message →
      </button>

      <div className="contact-status" role="status">
        {draft && (
          <p className="success">
            Your message is ready in your email app. Press send there to deliver it. Nothing opened?{" "}
            <a href={draft.gmail} target="_blank" rel="noreferrer">Open in Gmail</a> or{" "}
            <button type="button" onClick={copyEmail}>{copied ? "Address copied ✓" : "copy the address"}</button>.
          </p>
        )}
      </div>
    </form>
  );
}

export default function ContactSection() {
  return (
    <section id="Contact" className="section-pad container">
      <SectionHeading eyebrow="Contact" lead="Get In" accent="Touch">
        Open to Software Engineer and DevOps roles. Drop a message and I'll get back to you!
      </SectionHeading>

      <div className="contact-grid">
        <FadeSection>
          <div className="contact-info-column">
            {DETAILS.map((info) => (
              <div key={info.label} className="glass-card contact-info" style={{ "--tone": info.color }}>
                <div className="contact-icon"><Icon name={info.icon} /></div>
                <div>
                  <div className="contact-label">{info.label}</div>
                  {HREFS[info.label] ? (
                    <a className="contact-value" href={`${HREFS[info.label]}${info.val}`}>{info.val}</a>
                  ) : (
                    <div className="contact-value">{info.val}</div>
                  )}
                </div>
              </div>
            ))}

            <div className="hero-socials">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  className="hero-social-chip"
                  data-magnetic
                  href={link.href}
                  {...(link.label === "Email" ? {} : { target: "_blank", rel: "noreferrer" })}
                >
                  <SocialIcon name={link.label} />
                  {link.label}
                </a>
              ))}
            </div>

            <div className="status-badge">
              <span className="status-dot" />
              Seeking Software / DevOps Engineer roles
            </div>
          </div>
        </FadeSection>

        <FadeSection style={{ transitionDelay: "0.12s" }}>
          <ContactForm />
        </FadeSection>
      </div>
    </section>
  );
}
