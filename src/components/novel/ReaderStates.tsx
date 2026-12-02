import Link from "next/link";

interface ReaderLoadingStateProps {
  label?: string;
}

export function ReaderLoadingState({
  label = "Preparing folio…",
}: ReaderLoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[60dvh] w-full max-w-[var(--reading-measure)] flex-col items-center justify-center px-5 py-16 text-center"
    >
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-sm border border-antique-gold/40 bg-ink-soft font-display text-xl text-antique-gold">
        契
      </div>
      <p className="font-ui text-xs uppercase tracking-[0.22em] text-muted-text">
        {label}
      </p>
      <div className="mt-8 w-full max-w-md space-y-3" aria-hidden="true">
        <div className="mx-auto h-3 w-3/4 rounded-sm bg-ivory/10" />
        <div className="mx-auto h-3 w-full rounded-sm bg-ivory/8" />
        <div className="mx-auto h-3 w-5/6 rounded-sm bg-ivory/8" />
      </div>
    </div>
  );
}

interface ReaderErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ReaderErrorState({
  title = "This folio could not be opened",
  message = "An unexpected interruption prevented the chapter from rendering cleanly. You may try again or return to the frontispiece.",
  onRetry,
}: ReaderErrorStateProps) {
  return (
    <section
      role="alert"
      className="mx-auto flex min-h-[60dvh] w-full max-w-lg flex-col items-center justify-center px-5 py-16 text-center"
    >
      <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-crimson/60 bg-crimson/15 font-display text-lg text-rose">
        断
      </div>
      <h1 className="font-display text-2xl font-medium tracking-wide text-ivory sm:text-3xl">
        {title}
      </h1>
      <p className="mt-3 font-prose text-base leading-relaxed text-muted-text">
        {message}
      </p>

      <div className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-antique-gold/60 bg-ink-soft px-6 py-2.5 font-ui text-sm font-medium tracking-wide text-ivory transition-colors active:bg-ink-elevated"
          >
            Attempt Again
          </button>
        )}
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-ivory/20 px-6 py-2.5 font-ui text-sm font-medium tracking-wide text-parchment transition-colors active:bg-ivory/10"
        >
          Return to Cover
        </Link>
      </div>
    </section>
  );
}
