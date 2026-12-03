import { GentleReveal } from "@/components/motion/primitives";
import { CinematicImage } from "@/components/novel/CinematicImage";
import { CinematicScene } from "@/components/novel/CinematicScene";
import type { IllustrationAsset, SceneMood } from "@/content/types";

interface SceneTransitionProps {
  title?: string;
  subtitle?: string;
  mood?: SceneMood;
  asset?: IllustrationAsset;
}

/**
 * Illustrated or ornamental transition bridging major dramatic scenes.
 */
export function SceneTransition({
  title,
  subtitle,
  mood,
  asset,
}: SceneTransitionProps) {
  return (
    <CinematicScene mood={mood} className="my-8 sm:my-10">
      <GentleReveal>
        <div className="mx-auto w-full max-w-[var(--reading-measure)] px-5 pt-4 text-center sm:px-6">
          <div
            aria-hidden="true"
            className="mx-auto mb-4 flex max-w-xs items-center justify-center gap-3"
          >
            <span className="h-px flex-1 bg-antique-gold/25" />
            <span className="h-1.5 w-1.5 rotate-45 border border-antique-gold/70" />
            <span className="h-px flex-1 bg-antique-gold/25" />
          </div>

          {title && (
            <p className="font-ui text-[11px] font-medium uppercase tracking-[0.22em] text-antique-gold">
              {title}
            </p>
          )}
          {subtitle && (
            <p className="mt-1 font-display text-base italic text-rose/90">
              {subtitle}
            </p>
          )}
        </div>

        {asset && <CinematicImage asset={asset} bleed="cinematic" />}
      </GentleReveal>
    </CinematicScene>
  );
}
