import { useEffect, useRef } from "react";

/** Decorative follower ring. The native cursor stays visible. */
export default function Cursor() {
  const ringRef = useRef(null);

  useEffect(() => {
    const ring = ringRef.current;
    const enabled =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (!ring || !enabled) return undefined;

    const target = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    let frame = 0;
    let seen = false;

    const tick = () => {
      position.x += (target.x - position.x) * 0.2;
      position.y += (target.y - position.y) * 0.2;
      ring.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
      const moving = Math.abs(target.x - position.x) + Math.abs(target.y - position.y) > 0.1;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const handleMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!seen) {
        seen = true;
        Object.assign(position, target);
      }
      ring.classList.add("is-on");
      ring.classList.toggle("is-hover", Boolean(event.target.closest?.("a, button, input, textarea")));
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const handleLeave = () => ring.classList.remove("is-on");

    document.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div ref={ringRef} className="cursor" aria-hidden="true">
      <span />
    </div>
  );
}
