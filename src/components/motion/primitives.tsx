"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Cinematic easing curve: deliberate initial motion that settles softly like ink on paper.
 */
export const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  entrance: 0.45,
  title: 0.65,
  image: 0.95,
  nav: 0.24,
} as const;

interface GentleRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Subtle section entrance that settles softly once into view without blocking scroll.
 */
export function GentleReveal({
  children,
  className,
  delay = 0,
}: GentleRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: MOTION_DURATION.entrance,
        delay,
        ease: CINEMA_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TitleRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Gentle literary title reveal for cover titles, act banners, and chapter headings.
 */
export function TitleReveal({
  children,
  className,
  delay = 0.05,
}: TitleRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: MOTION_DURATION.title,
        delay,
        ease: CINEMA_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ChapterEntranceProps {
  children: ReactNode;
  className?: string;
}

/**
 * Non-blocking page/chapter entrance wrapper.
 */
export function ChapterEntrance({ children, className }: ChapterEntranceProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: MOTION_DURATION.entrance,
        ease: CINEMA_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SlowImageFrameProps {
  children: ReactNode;
  className?: string;
}

/**
 * Slow cinematic image reveal: gentle opacity and micro-scale settle without heavy blurs.
 */
export function SlowImageFrame({ children, className }: SlowImageFrameProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.025 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: MOTION_DURATION.image,
        ease: CINEMA_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle hairline rule expansion for chapter-ending seals and act dividers.
 */
export function ChapterTransitionMark({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  const lineVariants: Variants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: { duration: 0.75, ease: CINEMA_EASE },
    },
  };

  return (
    <div
      className={`flex items-center justify-center gap-4 ${className ?? ""}`}
      aria-hidden="true"
    >
      {prefersReduced ? (
        <span className="h-px w-14 bg-antique-gold/40" />
      ) : (
        <motion.span
          variants={lineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="h-px w-14 origin-right bg-antique-gold/40"
        />
      )}
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-sm border border-crimson/60 bg-crimson/15 font-display text-xs text-rose">
        契
      </span>
      {prefersReduced ? (
        <span className="h-px w-14 bg-antique-gold/40" />
      ) : (
        <motion.span
          variants={lineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="h-px w-14 origin-left bg-antique-gold/40"
        />
      )}
    </div>
  );
}

/**
 * Ultra-lightweight ambient ink atmosphere overlay.
 * Static radial light washes — zero floating particles, zero blur filters.
 */
export function AtmosphereBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute inset-x-0 top-0 h-[55vh]"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 50% 0%, rgba(135, 61, 71, 0.08), transparent 72%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[40vh]"
        style={{
          background:
            "radial-gradient(ellipse 85% 70% at 50% 100%, rgba(10, 12, 19, 0.7), transparent 75%)",
        }}
      />
    </div>
  );
}
