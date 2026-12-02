"use client";

import Image from "next/image";
import { useState } from "react";
import { SlowImageFrame } from "@/components/motion/primitives";
import type { AspectRatioPreset, IllustrationAsset } from "@/content/types";

interface CinematicImageProps {
  asset: IllustrationAsset;
  bleed?: "column" | "cinematic";
  priority?: boolean;
  className?: string;
}

const ASPECT_CLASS: Record<AspectRatioPreset, string> = {
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
  "21/9": "aspect-[21/9]",
};

/**
 * Responsive illustration frame with focal-point cropping, lazy loading,
 * graceful error fallback, and poetic captioning.
 */
export function CinematicImage({
  asset,
  bleed = "column",
  priority = false,
  className = "",
}: CinematicImageProps) {
  const [hasError, setHasError] = useState(false);

  const isCinematic = bleed === "cinematic";
  const figureContainerClass = isCinematic
    ? "my-10 sm:my-12 w-full max-w-4xl mx-auto"
    : "my-8 sm:my-10 w-full max-w-[var(--reading-measure)] mx-auto";

  const sizes = isCinematic
    ? "(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 896px"
    : "(max-width: 640px) 92vw, 640px";

  return (
    <figure className={`${figureContainerClass} ${className}`}>
      <SlowImageFrame>
        <div
          className={`relative w-full overflow-hidden border border-antique-gold/25 bg-ink-deep ${ASPECT_CLASS[asset.aspectRatio]} ${
            isCinematic ? "rounded-none sm:rounded-sm" : "rounded-sm"
          }`}
        >
          {hasError ? (
            <div
              role="img"
              aria-label={asset.alt}
              className="flex h-full w-full flex-col items-center justify-center gap-2 bg-ink-soft px-6 text-center"
            >
              <span className="font-display text-lg tracking-widest text-antique-gold">
                {asset.plateNumber ?? "Plate"}
              </span>
              <p className="max-w-sm font-ui text-xs leading-relaxed text-muted-text">
                {asset.alt}
              </p>
            </div>
          ) : (
            <Image
              src={asset.src}
              alt={asset.alt}
              fill
              sizes={sizes}
              priority={priority}
              loading={priority ? undefined : "lazy"}
              onError={() => setHasError(true)}
              className="object-cover"
              style={{
                objectPosition: asset.focalPoint ?? "50% 50%",
              }}
            />
          )}

          {/* Subtle inner vignette to seat illustration in midnight ink */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_36px_rgba(10,12,19,0.55)]"
          />
        </div>
      </SlowImageFrame>

      {(asset.caption || asset.plateNumber) && (
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 sm:px-1 font-ui text-xs leading-relaxed text-muted-text">
          {asset.plateNumber && (
            <span className="uppercase tracking-[0.18em] text-antique-gold">
              {asset.plateNumber}
            </span>
          )}
          {asset.caption && <span className="italic">{asset.caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
