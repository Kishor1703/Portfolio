import { CERT_TABS, CERTS } from "../portfolioData";
import { CertificateModal, FadeSection, SectionHeading } from "../portfolioComponents";
import Icon from "../Icon";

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
      <section id="Certificates" className="section-pad container certificates-section">
        <div className="certificates-hero">
          <SectionHeading eyebrow="Achievements" lead="Proof of" accent="Craft">
            A curated collection of internships, projects, and coursework that reflect how I learn, build, and ship.
          </SectionHeading>

          <div className="certificates-stats">
            <div className="cert-stat-card">
              <strong>{filteredCerts.length}</strong>
              <span>{certTab === "All" ? "Visible credentials" : `${certTab} credentials`}</span>
            </div>
            <div className="cert-stat-card">
              <strong>{CERT_TABS.length - 1}</strong>
              <span>Tracks covered</span>
            </div>
          </div>
        </div>

        <div className="cert-filter-row" role="group" aria-label="Filter certificates">
          {CERT_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`cert-tab ${certTab === tab ? "active" : ""}`}
              aria-pressed={certTab === tab}
              onClick={() => onSelectTab(tab)}
            >
              {tab}
              <span className="cert-count">
                {tab === "All" ? CERTS.length : CERTS.filter((cert) => cert.type === tab).length}
              </span>
            </button>
          ))}
        </div>

        <FadeSection>
          {/* Keyed by tab so every filter change replays the entrance animation. */}
          <div className="certificates-grid" key={certTab}>
            {filteredCerts.map((cert, index) => (
              <div className="cert-cell" key={`${cert.title}-${cert.image}`} style={{ "--i": index }}>
                <article className="glass-card cert-showcase-card" data-tilt>
                  <button
                    type="button"
                    className="cert-preview-button"
                    aria-label={`Preview ${cert.title} certificate`}
                    onClick={() => onOpenCert(cert)}
                  >
                    {cert.image ? (
                      <div className="cert-img-wrap">
                        <img className="cert-img" src={cert.thumb ?? cert.image} alt="" loading="lazy" decoding="async" />
                      </div>
                    ) : (
                      <div className="cert-showcase-fallback"><Icon name={cert.icon} /></div>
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
                      View certificate →
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </FadeSection>

        {filteredCerts.length === 0 ? (
          <div className="glass-card cert-empty-state">
            <h3>No certificates in this track yet</h3>
            <p>Try another filter to explore internships, coursework, and project credentials.</p>
          </div>
        ) : null}
      </section>

      <CertificateModal activeCert={activeCert} onClose={onCloseCert} />
    </>
  );
}
