import { CERT_TABS } from "../portfolioData";
import { CertificateModal, FadeSection } from "../portfolioComponents";

export default function CertificatesSection({
  activeCert,
  certTab,
  filteredCerts,
  onCloseCert,
  onOpenCert,
  onSelectTab,
}) {
  return (
    <>
      <section id="Certificates" className="section-pad certificates-section" style={{ padding: "8rem 4rem", maxWidth: "1200px", margin: "0 auto" }}>
        <FadeSection>
          <div className="certificates-hero glass-card">
            <div className="certificates-copy">
              <span className="tag" style={{ marginBottom: "1rem", display: "inline-block" }}>
                Achievements
              </span>
              <h2 className="certificates-title">
                Proof of <span className="grad-text">Craft</span>
              </h2>
              <p className="certificates-subtitle">
                A curated collection of internships, projects, and coursework that reflect how I learn, build, and ship.
              </p>
            </div>

            <div className="certificates-stats">
              <div className="cert-stat-card">
                <strong>{filteredCerts.length}</strong>
                <span>{certTab === "All" ? "Visible credentials" : `${certTab} credentials`}</span>
              </div>
              <div className="cert-stat-card">
                <strong>3</strong>
                <span>Tracks covered</span>
              </div>
            </div>
          </div>
        </FadeSection>

        <div className="cert-filter-row">
          {CERT_TABS.map((tab) => (
            <button key={tab} className={`cert-tab ${certTab === tab ? "active" : ""}`} onClick={() => onSelectTab(tab)}>
              {tab}
            </button>
          ))}
        </div>

        <div className="certificates-grid">
          {filteredCerts.map((cert, index) => (
            <FadeSection key={`${cert.title}-${index}`} style={{ transitionDelay: `${index * 0.08}s` }}>
              <article className="glass-card cert-showcase-card">
                <button
                  type="button"
                  className="cert-preview-button"
                  onClick={() => onOpenCert(cert)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      onOpenCert(cert);
                    }
                  }}
                >
                  {cert.image ? (
                    <div className="cert-img-wrap cert-showcase-media">
                      <img className="cert-img" src={cert.image} alt={`${cert.title} certificate`} />
                    </div>
                  ) : (
                    <div className="cert-showcase-fallback">{cert.emoji}</div>
                  )}
                </button>

                <div className="cert-showcase-content">
                  <div className="cert-showcase-topline">
                    <span className="cert-showcase-index">#{String(index + 1).padStart(2, "0")}</span>
                    <span className="tag cert-type-tag">{cert.type}</span>
                  </div>

                  <h3 className="cert-showcase-title">{cert.title}</h3>
                  <p className="cert-showcase-org">{cert.org}</p>

                  <button type="button" className="cert-view-link" onClick={() => onOpenCert(cert)}>
                    View certificate
                  </button>
                </div>
              </article>
            </FadeSection>
          ))}
        </div>

        {filteredCerts.length === 0 ? (
          <FadeSection>
            <div className="glass-card cert-empty-state">
              <h3>No certificates in this track yet</h3>
              <p>Try another filter to explore internships, coursework, and project credentials.</p>
            </div>
          </FadeSection>
        ) : null}
      </section>

      <CertificateModal activeCert={activeCert} onClose={onCloseCert} />
    </>
  );
}
