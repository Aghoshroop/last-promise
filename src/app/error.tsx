"use client";

import { useEffect } from "react";
import { ReaderErrorState } from "@/components/novel/ReaderStates";
import { ReadingShell } from "@/components/novel/ReadingShell";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Chronicle route error:", error);
  }, [error]);

  return (
    <ReadingShell showBottomBar={false}>
      <ReaderErrorState
        title="An interruption crossed this folio"
        message="This passage encountered an unexpected rendering error. You may attempt to reopen it or return to the book cover."
        onRetry={reset}
      />
    </ReadingShell>
  );
}
