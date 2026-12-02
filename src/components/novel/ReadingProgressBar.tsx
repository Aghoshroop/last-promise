"use client";

import { useReadingProgress } from "@/components/motion/useReadingProgress";

interface ReadingProgressBarProps {
  targetId?: string;
}

/**
 * Hairline top reading progress indicator.
 * Uses transform scaleX for GPU-friendly compositing without layout shift.
 */
export function ReadingProgressBar({
  targetId = "main-reading-content",
}: ReadingProgressBarProps) {
  const progress = useReadingProgress(targetId);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2px] bg-ivory/10"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-crimson-bright via-antique-gold to-parchment transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
