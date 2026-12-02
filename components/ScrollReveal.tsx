"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Site-wide gentle scroll-in animation. Content blocks inside <main> sections fade/slide up as they
 * enter the viewport; items in grids stagger. Anything already visible on load is left alone, and
 * users who prefer reduced motion get no animation.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = new Set<HTMLElement>();
    document.querySelectorAll<HTMLElement>("main section > div > *").forEach((el) => {
      const isGrid = el.matches(".grid, .flex-wrap");
      if (isGrid && el.children.length > 1) {
        Array.from(el.children).forEach((c, i) => {
          (c as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(i, 6) * 90}ms`);
          targets.add(c as HTMLElement);
        });
      } else {
        targets.add(el);
      }
    });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    const vh = window.innerHeight;
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.92) return; // already on screen: don't hide
      el.classList.add("reveal");
      io.observe(el);
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
