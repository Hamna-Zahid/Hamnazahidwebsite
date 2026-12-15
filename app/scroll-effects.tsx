"use client";

import { useEffect } from "react";

export default function ScrollEffects() {
  useEffect(() => {
    const revealItems = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".hero, .section, .closing, [data-reveal]"
      )
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
      );

      revealItems.forEach((item) => observer.observe(item));

      let frame = 0;
      const updateHeroPosition = () => {
        frame = 0;
        const progress = Math.min(window.scrollY / window.innerHeight, 1);
        document.documentElement.style.setProperty(
          "--hero-scroll",
          progress.toFixed(3)
        );
      };
      const onScroll = () => {
        if (!frame) frame = window.requestAnimationFrame(updateHeroPosition);
      };
      updateHeroPosition();
      window.addEventListener("scroll", onScroll, { passive: true });

      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
        if (frame) window.cancelAnimationFrame(frame);
      };
    }

    revealItems.forEach((item) => item.classList.add("is-visible"));
  }, []);

  return null;
}
