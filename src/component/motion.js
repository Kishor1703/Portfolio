import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Hero intro, heading reveals and scroll parallax. Runs once the loader has lifted. */
export function useScrollMotion(rootRef, ready) {
  useEffect(() => {
    if (!ready || !rootRef.current) return undefined;

    const media = gsap.matchMedia(rootRef.current);

    media.add(MOTION_OK, () => {
      gsap
        .timeline({ defaults: { ease: "power4.out", duration: 1 } })
        .from(".hero-char", { yPercent: 115, stagger: 0.05 })
        .from(".hero-line", { yPercent: 115 }, "-=0.75")
        .from("[data-intro]", { y: 24, autoAlpha: 0, stagger: 0.09, duration: 0.8 }, "-=0.7")
        .from(".hero-portrait", { scale: 0.86, autoAlpha: 0, duration: 1.2 }, 0.15);

      gsap.utils.toArray("[data-heading]").forEach((heading) => {
        gsap.from(heading.querySelector(".title-line"), {
          yPercent: 110,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: { trigger: heading, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray("[data-parallax]").forEach((element) => {
        gsap.to(element, {
          y: () => Number(element.dataset.parallax),
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.6, invalidateOnRefresh: true },
        });
      });

      gsap.utils.toArray(".timeline").forEach((timeline) => {
        gsap.from(timeline.querySelector(".timeline-rail"), {
          scaleY: 0,
          ease: "none",
          scrollTrigger: { trigger: timeline, start: "top 75%", end: "bottom 60%", scrub: true },
        });
      });

      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
      });
    });

    // Filtering certificates changes the page height, so trigger positions need recalculating.
    let timer = 0;
    const resize = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    resize.observe(rootRef.current);

    return () => {
      window.clearTimeout(timer);
      resize.disconnect();
      media.revert();
    };
  }, [ready, rootRef]);
}

/**
 * Magnetic buttons and 3D card tilt, delegated from the document so that cards
 * mounted later (certificate filtering) work without extra wiring.
 * Uses the `translate` property and CSS variables so hover transforms never conflict.
 */
export function usePointerEffects() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || !window.matchMedia(MOTION_OK).matches) return undefined;

    let magnet = null;
    let card = null;

    const release = (nextMagnet, nextCard) => {
      if (magnet && magnet !== nextMagnet) magnet.style.translate = "";
      if (card && card !== nextCard) {
        card.style.removeProperty("--rx");
        card.style.removeProperty("--ry");
      }
      magnet = nextMagnet;
      card = nextCard;
    };

    const handleMove = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      release(target?.closest("[data-magnetic]") ?? null, target?.closest("[data-tilt]") ?? null);

      if (magnet) {
        const box = magnet.getBoundingClientRect();
        const x = event.clientX - box.left - box.width / 2;
        const y = event.clientY - box.top - box.height / 2;
        magnet.style.translate = `${x * 0.18}px ${y * 0.28}px`;
      }

      if (card) {
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        card.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
        card.style.setProperty("--ry", `${(x - 0.5) * 7}deg`);
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
      }
    };

    const handleLeave = () => release(null, null);

    document.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);

    return () => {
      release(null, null);
      document.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
    };
  }, []);
}
