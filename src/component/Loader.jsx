import { useEffect, useState } from "react";

const HOLD_MS = 1200;
const LIFT_MS = 700;

export default function Loader({ onDone }) {
  const [phase, setPhase] = useState("in");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("gone");
      onDone();
      return undefined;
    }

    const lift = window.setTimeout(() => {
      setPhase("out");
      onDone();
    }, HOLD_MS);
    const remove = window.setTimeout(() => setPhase("gone"), HOLD_MS + LIFT_MS);

    return () => {
      window.clearTimeout(lift);
      window.clearTimeout(remove);
    };
  }, [onDone]);

  if (phase === "gone") return null;

  return (
    <div className={`loader ${phase === "out" ? "is-out" : ""}`} aria-hidden="true">
      <div className="loader-mark grad-text">KK</div>
      <div className="loader-bar">
        <span />
      </div>
    </div>
  );
}
