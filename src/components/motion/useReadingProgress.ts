"use client";

import { useEffect, useState } from "react";

/**
 * Passive scroll progress tracker (0 to 1) over the document or a target element.
 * Never intercepts or hijacks native scroll behavior.
 */
export function useReadingProgress(targetId = "main-reading-content"): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const calculateProgress = () => {
      const target = document.getElementById(targetId);
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;

      if (!target) {
        const maxScroll = Math.max(
          document.documentElement.scrollHeight - viewportHeight,
          1
        );
        setProgress(Math.min(Math.max(scrollY / maxScroll, 0), 1));
        return;
      }

      const rect = target.getBoundingClientRect();
      const elementTop = rect.top + scrollY;
      const elementHeight = target.offsetHeight;
      const scrollableDistance = Math.max(elementHeight - viewportHeight * 0.7, 1);
      const raw = (scrollY - elementTop + viewportHeight * 0.15) / scrollableDistance;
      setProgress(Math.min(Math.max(raw, 0), 1));
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(calculateProgress);
    };

    calculateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [targetId]);

  return progress;
}
