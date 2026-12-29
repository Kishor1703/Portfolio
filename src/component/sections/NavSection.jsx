import { useEffect, useLayoutEffect, useRef, useState } from "react";

export default function NavSection({
  activeNav,
  downloadCV,
  navItems,
  navOpen,
  onToggleNav,
  scrollToSection,
}) {
  const listRef = useRef(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const [scrolled, setScrolled] = useState(false);

  useLayoutEffect(() => {
    const measure = () => {
      const active = listRef.current?.querySelector(".nav-link.active")?.parentElement;
      if (active) setPill({ left: active.offsetLeft, width: active.offsetWidth });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeNav]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!navOpen) return undefined;

    const wide = window.matchMedia("(min-width: 1001px)");
    const close = () => onToggleNav();
    const onKey = (event) => event.key === "Escape" && close();
    const onWide = (event) => event.matches && close();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [navOpen, onToggleNav]);

  const renderLink = (item) => (
    <button
      type="button"
      className={`nav-link ${activeNav === item ? "active" : ""}`}
      aria-current={activeNav === item ? "location" : undefined}
      onClick={() => scrollToSection(item)}
    >
      {item}
    </button>
  );

  return (
    <nav className={`site-nav ${scrolled ? "is-scrolled" : ""} ${navOpen ? "is-open" : ""}`} aria-label="Primary">
      <div className="nav-bar">
        <button type="button" className="nav-brand" onClick={() => scrollToSection("Home")} aria-label="Go to home">
          <span className="grad-text">KK</span>
          <span className="nav-brand-sub">Portfolio</span>
        </button>

        <ul className="nav-links" ref={listRef}>
          <li className="nav-pill" aria-hidden="true" style={{ width: pill.width, transform: `translateX(${pill.left}px)` }} />
          {navItems.map((item) => (
            <li key={item}>{renderLink(item)}</li>
          ))}
        </ul>

        <button type="button" className="glow-btn nav-cta" data-magnetic onClick={() => scrollToSection("Contact")}>
          Hire Me
        </button>

        <button
          className="nav-toggle"
          type="button"
          aria-label={navOpen ? "Close menu" : "Open menu"}
          aria-expanded={navOpen}
          aria-controls="nav-drawer"
          onClick={onToggleNav}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="nav-drawer" className="nav-drawer" inert={!navOpen}>
        <ul>
          {navItems.map((item, index) => (
            <li key={item} style={{ "--i": index }}>
              {renderLink(item)}
            </li>
          ))}
        </ul>
        <div className="nav-drawer-actions">
          <button type="button" className="glow-btn" onClick={() => scrollToSection("Contact")}>
            Hire Me
          </button>
          <button type="button" className="outline-btn" onClick={downloadCV}>
            Download CV
          </button>
        </div>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </nav>
  );
}
