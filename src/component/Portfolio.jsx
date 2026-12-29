import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import "./Portfolio.css";
import { CERTS, NAV, RESUME_PDF, SOCIAL_LINKS } from "./portfolioData";
import Cursor from "./Cursor";
import Loader from "./Loader";
import { usePointerEffects, useScrollMotion } from "./motion";
import NavSection from "./sections/NavSection";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import StatsSection from "./sections/StatsSection";
import ProjectsSection from "./sections/ProjectsSection";
import ResumeSection from "./sections/ResumeSection";
import CertificatesSection from "./sections/CertificatesSection";
import ContactSection from "./sections/ContactSection";
import FooterSection from "./sections/FooterSection";

// Three.js is large, so it loads after the page content.
const ThreeBackground = lazy(() => import("./ThreeBackground"));

export default function Portfolio() {
  const [activeNav, setActiveNav] = useState("Home");
  const [certTab, setCertTab] = useState("All");
  const [statsRun, setStatsRun] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [activeCert, setActiveCert] = useState(null);
  const [ready, setReady] = useState(false);
  const statsRef = useRef(null);
  const shellRef = useRef(null);
  const finishLoading = useCallback(() => setReady(true), []);
  const toggleNav = useCallback(() => setNavOpen((value) => !value), []);

  useScrollMotion(shellRef, ready);
  usePointerEffects();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsRun(true);
        }
      },
      { threshold: 0.3 },
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // The active section is the last one whose top has passed 35% of the viewport.
  // (Ratio-based observers misreport sections that are much taller than the screen.)
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const current = atEnd
        ? NAV[NAV.length - 1]
        : NAV.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= line).pop();
      setActiveNav(current ?? NAV[0]);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = RESUME_PDF;
    link.download = "Kishor_Kumar_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openEmail = () => {
    const email = "pskishor196@gmail.com";
    const subject = encodeURIComponent("Portfolio Contact");
    const body = encodeURIComponent("Hi Kishor,");
    const mailto = `mailto:${email}?subject=${subject}&body=${body}`;
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;

    try {
      window.location.href = mailto;
      setTimeout(() => {
        window.open(gmail, "_blank", "noopener,noreferrer");
      }, 700);
    } catch {
      window.open(gmail, "_blank", "noopener,noreferrer");
    }
  };

  const scrollToSection = (id) => {
    setActiveNav(id);
    setNavOpen(false);
    // Wait a frame so the mobile menu has released the scroll lock.
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
  };

  const filteredCerts =
    certTab === "All" ? CERTS : CERTS.filter((cert) => cert.type === certTab);

  return (
    <>
      <Loader onDone={finishLoading} />
      <Suspense fallback={<div className="three-background" />}>
        <ThreeBackground />
      </Suspense>
      <div className="backdrop-grid" aria-hidden="true" />
      <div className="portfolio-shell" ref={shellRef}>
        <div className="orb orb1" aria-hidden="true" data-parallax="220" />
        <div className="orb orb2" aria-hidden="true" data-parallax="-260" />
        <div className="orb orb3" aria-hidden="true" data-parallax="-140" />

        <NavSection
          activeNav={activeNav}
          downloadCV={downloadCV}
          navItems={NAV}
          navOpen={navOpen}
          onToggleNav={toggleNav}
          scrollToSection={scrollToSection}
        />

        <main>
          <HeroSection
            downloadCV={downloadCV}
            openEmail={openEmail}
            profileLinks={SOCIAL_LINKS}
            scrollToSection={scrollToSection}
          />
          <AboutSection />
          <StatsSection ref={statsRef} run={statsRun} />
          <ProjectsSection />
          <ResumeSection />
          <CertificatesSection
            activeCert={activeCert}
            certTab={certTab}
            filteredCerts={filteredCerts}
            onCloseCert={() => setActiveCert(null)}
            onOpenCert={setActiveCert}
            onSelectTab={setCertTab}
          />
          <ContactSection />
        </main>
        <FooterSection navItems={NAV} scrollToSection={scrollToSection} />
      </div>
      <div className="grain" aria-hidden="true" />
      <Cursor />
    </>
  );
}
