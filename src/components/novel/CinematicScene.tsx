import type { ReactNode } from "react";
import type { SceneMood } from "@/content/types";

interface CinematicSceneProps {
  mood?: SceneMood;
  children: ReactNode;
  className?: string;
}

const MOOD_GLOW: Record<SceneMood, string> = {
  northern:
    "radial-gradient(ellipse 80% 55% at 50% 20%, rgba(72, 92, 128, 0.11), transparent 72%)",
  training:
    "radial-gradient(ellipse 80% 55% at 50% 25%, rgba(169, 163, 154, 0.08), transparent 72%)",
  southern:
    "radial-gradient(ellipse 80% 55% at 50% 25%, rgba(181, 154, 112, 0.11), transparent 72%)",
  pavilion:
    "radial-gradient(ellipse 80% 55% at 50% 25%, rgba(120, 130, 108, 0.09), transparent 72%)",
  margin:
    "radial-gradient(ellipse 80% 55% at 50% 25%, rgba(181, 154, 112, 0.09), transparent 72%)",
  cedar:
    "radial-gradient(ellipse 80% 55% at 50% 25%, rgba(135, 61, 71, 0.1), transparent 72%)",
  horizon:
    "radial-gradient(ellipse 85% 60% at 50% 35%, rgba(173, 119, 122, 0.11), transparent 74%)",
};

/**
 * Subtle atmospheric mood shift around major manuscript scenes without
 * distracting gradients or bright overlays.
 */
export function CinematicScene({
  mood,
  children,
  className = "",
}: CinematicSceneProps) {
  if (!mood) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      data-scene-mood={mood}
      className={`relative transition-colors duration-700 ${className}`}
      style={{ backgroundImage: MOOD_GLOW[mood] }}
    >
      {children}
    </div>
  );
}
