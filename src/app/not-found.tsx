import { ReaderErrorState } from "@/components/novel/ReaderStates";
import { ReadingShell } from "@/components/novel/ReadingShell";

export default function NotFound() {
  return (
    <ReadingShell showBottomBar={false}>
      <ReaderErrorState
        title="Unwritten Folio"
        message="The act or chapter you requested is not yet bound into this edition."
      />
    </ReadingShell>
  );
}
