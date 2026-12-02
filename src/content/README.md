# Manuscript & Continuity Architecture

Story content is decoupled from React UI components under `src/content/`:

- `src/content/manuscript/act-1.ts` … `act-5.ts` — One file per Act holding `ACT_<N>_META` and `ACT_<N>_CHAPTERS`.
- `src/content/manuscript/index.ts` — Exports ordered `MANUSCRIPT_ACTS` and `MANUSCRIPT_CHAPTERS`.
- `src/content/book.ts` & `src/content/chapters.ts` — Public content entrypoints consumed by routes and components.
- `src/content/navigation.ts` — Route lookup, static params, and cross-act adjacent chapter helpers.
- `src/content/illustrations.ts` — Illustration plate registry with aspect ratios, focal points, and captions.
- `src/content/continuity/` — Internal character profiles (`Kael`, `Seren`), relationships, fictional kingdoms/locations, timeline eras, event log, and continuity rules.

## Adding or Revising an Approved Chapter

1. Open the relevant Act file (`src/content/manuscript/act-1.ts` … `act-5.ts`).
2. Add or edit a `ChapterData` object inside `ACT_<N>_CHAPTERS`:
   - Set `manuscriptStatus: "approved"` once the chapter text is finalized.
   - Populate `title`, `subtitle`, `introduction`, optional `locationAndTime`, `readingMinutes`, `epigraph`, `openingIllustration`, `sections` (`prose`, `dialogue`, `scene-break`, `epigraph`, `parchment-note`, `illustration`), and `closingLine`.
   - Set `isFinalInAct: true` only on the last chapter of that Act (so the `ActEnding` ceremony appears before the next Act).
3. No UI component or route files need to be modified.
