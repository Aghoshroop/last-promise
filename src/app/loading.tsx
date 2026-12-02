import { ReaderLoadingState } from "@/components/novel/ReaderStates";
import { ReadingShell } from "@/components/novel/ReadingShell";

export default function Loading() {
  return (
    <ReadingShell showBottomBar={false}>
      <ReaderLoadingState label="Opening chronicle folio…" />
    </ReadingShell>
  );
}
