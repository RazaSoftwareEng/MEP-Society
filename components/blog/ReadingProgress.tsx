"use client";

import { useEffect, useState } from "react";

/** Thin progress bar at the top of the window showing how far the article has been read. */
export default function ReadingProgress({ targetId }: { targetId: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const update = () => {
      const { top, height } = el.getBoundingClientRect();
      const total = height - window.innerHeight;
      setProgress(total <= 0 ? 1 : Math.min(1, Math.max(0, -top / total)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetId]);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent" aria-hidden>
      <div className="h-full origin-left bg-brand-gradient transition-transform duration-150" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
