interface IllustrationCaptionProps {
  plateNumber?: string;
  caption?: string;
}

/**
 * Consistent editorial plate numbering and poetic caption below illustrations.
 */
export function IllustrationCaption({
  plateNumber,
  caption,
}: IllustrationCaptionProps) {
  if (!plateNumber && !caption) return null;

  return (
    <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 sm:px-1 font-ui text-xs leading-relaxed text-muted-text">
      {plateNumber && (
        <span className="uppercase tracking-[0.18em] text-antique-gold">
          {plateNumber}
        </span>
      )}
      {caption && <span className="italic">{caption}</span>}
    </figcaption>
  );
}
