import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useCountUp, useFadeIn } from "./portfolioHooks";
import Icon from "./Icon";

export function FadeSection({ children, style }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="fade-in" style={style}>
      {children}
    </div>
  );
}

export function SkillBar({ name, level }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
        }
      },
      { threshold: 0.4 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ marginBottom: "1.4rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 600, fontSize: "0.9rem" }}>{name}</span>
        <span style={{ fontSize: "0.8rem", color: "#00e5ff" }}>{level}%</span>
      </div>
      <div style={{ height: "6px", background: "rgba(255,255,255,0.06)", borderRadius: "99px", overflow: "hidden" }}>
        <div className="skill-fill" style={{ width: animated ? `${level}%` : "0%" }} />
      </div>
    </div>
  );
}

export function SectionHeading({ eyebrow, lead, accent, children }) {
  return (
    <header className="section-head" data-heading>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">
        <span className="title-mask">
          <span className="title-line">
            {lead} <span className="grad-text">{accent}</span>
          </span>
        </span>
      </h2>
      {children ? <p className="section-sub">{children}</p> : null}
    </header>
  );
}

export function StatCard({ icon, val, suffix, label, run, style }) {
  const count = useCountUp(val, run);

  return (
    <div className={`stat-card ${run ? "is-running" : ""}`} style={style}>
      <div className="stat-icon"><Icon name={icon} /></div>
      <div className="stat-num grad-text" aria-label={`${val}${suffix}`}>
        {count}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

const EXIT_MS = 260;

export function CertificateModal({ activeCert, onClose }) {
  const [closing, setClosing] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const closeRef = useRef(null);
  const timer = useRef(0);

  const requestClose = useCallback(() => {
    setClosing(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(onClose, EXIT_MS);
  }, [onClose]);

  const requestCloseRef = useRef(requestClose);
  useEffect(() => {
    requestCloseRef.current = requestClose;
  }, [requestClose]);

  useEffect(() => {
    if (!activeCert) return undefined;

    setClosing(false);
    setZoomed(false);
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === "Escape") requestCloseRef.current();
      if (event.key === "Tab") {
        const items = [...document.querySelectorAll(".cert-modal button")];
        const next = (items.indexOf(document.activeElement) + (event.shiftKey ? -1 : 1) + items.length) % items.length;
        event.preventDefault();
        items[next]?.focus();
      }
    };
    document.addEventListener("keydown", handleKey);

    return () => {
      window.clearTimeout(timer.current);
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      opener?.focus?.({ preventScroll: true });
    };
  }, [activeCert]);

  if (!activeCert) {
    return null;
  }

  const trackOrigin = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    setOrigin(`${((event.clientX - box.left) / box.width) * 100}% ${((event.clientY - box.top) / box.height) * 100}%`);
  };

  return createPortal(
    <div
      className={`cert-modal ${closing ? "is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${activeCert.title} certificate`}
      onClick={requestClose}
    >
      <button ref={closeRef} type="button" className="cert-modal-close" onClick={requestClose} aria-label="Close certificate">
        ×
      </button>
      <figure className="cert-modal-inner" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className={`cert-modal-zoom ${zoomed ? "is-zoomed" : ""}`}
          aria-pressed={zoomed}
          aria-label={zoomed ? "Zoom out" : "Zoom in"}
          onClick={(event) => {
            trackOrigin(event);
            setZoomed((value) => !value);
          }}
          onPointerMove={zoomed ? trackOrigin : undefined}
        >
          <img
            className="cert-modal-img"
            style={{ transformOrigin: origin }}
            src={activeCert.image}
            alt={`${activeCert.title} certificate`}
          />
        </button>
        <figcaption>
          <strong>{activeCert.title}</strong>
          <span>{activeCert.org}</span>
        </figcaption>
      </figure>
    </div>,
    document.body,
  );
}
