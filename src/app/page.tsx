import { BookCover } from "@/components/novel/BookCover";
import { ChronicleIndex } from "@/components/novel/ChronicleIndex";
import { ReadingShell } from "@/components/novel/ReadingShell";
import { BOOK_META } from "@/content/book";
import { getFirstReadableChapter } from "@/content/navigation";

export default function HomePage() {
  const firstChapterPointer = getFirstReadableChapter();

  return (
    <ReadingShell
      contextLabel="Frontispiece"
      next={firstChapterPointer}
      showContextualRail={false}
      showBottomBar={true}
    >
      {/* Literary Book Cover */}
      <BookCover
        book={BOOK_META}
        startHref={`/read/${firstChapterPointer.actSlug}/${firstChapterPointer.chapterSlug}`}
      />

      {/* Five-Act Manuscript Index */}
      <ChronicleIndex />
    </ReadingShell>
  );
}
