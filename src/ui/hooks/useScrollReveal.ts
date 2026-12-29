import { useEffect, type RefObject } from "react";

export function useScrollReveal(
  rootRef: RefObject<HTMLElement | null>,
  routeKey: string,
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>(".bt-section"),
    );
    if (!targets.length) return;

    const viewportH = window.innerHeight || 800;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("bt-reveal-in");
          entry.target.classList.remove("bt-reveal");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -48px 0px", threshold: 0.05 },
    );

    for (const el of targets) {
      if (el.getBoundingClientRect().top > viewportH * 0.92) {
        el.classList.add("bt-reveal");
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, [rootRef, routeKey]);
}
