"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type TextScale = "standard" | "large";
export type LineRhythm = "relaxed" | "airy";

export interface SavedReadingLocation {
  actSlug: string;
  actRomanNumeral: string;
  chapterSlug: string;
  chapterRomanNumeral: string;
  chapterTitle: string;
  scrollPercent: number;
  updatedAt: string;
}

interface ReaderPreferencesContextValue {
  textScale: TextScale;
  setTextScale: (scale: TextScale) => void;
  lineRhythm: LineRhythm;
  setLineRhythm: (rhythm: LineRhythm) => void;
  lastVisited: SavedReadingLocation | null;
  visitedChapters: string[];
  recordChapterProgress: (
    location: Omit<SavedReadingLocation, "updatedAt">
  ) => void;
}

const ReaderPreferencesContext = createContext<ReaderPreferencesContextValue>({
  textScale: "standard",
  setTextScale: () => {},
  lineRhythm: "relaxed",
  setLineRhythm: () => {},
  lastVisited: null,
  visitedChapters: [],
  recordChapterProgress: () => {},
});

const TEXT_SCALE_KEY = "last-promise-text-scale";
const LINE_RHYTHM_KEY = "last-promise-line-rhythm";
const LAST_VISITED_KEY = "last-promise-last-visited";
const VISITED_LIST_KEY = "last-promise-visited-chapters";

export function ReaderPreferencesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [textScale, setTextScaleState] = useState<TextScale>("standard");
  const [lineRhythm, setLineRhythmState] = useState<LineRhythm>("relaxed");
  const [lastVisited, setLastVisited] = useState<SavedReadingLocation | null>(
    null
  );
  const [visitedChapters, setVisitedChapters] = useState<string[]>([]);

  useEffect(() => {
    try {
      const savedScale = window.localStorage.getItem(TEXT_SCALE_KEY);
      if (savedScale === "standard" || savedScale === "large") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTextScaleState(savedScale);
      }

      const savedRhythm = window.localStorage.getItem(LINE_RHYTHM_KEY);
      if (savedRhythm === "relaxed" || savedRhythm === "airy") {
        setLineRhythmState(savedRhythm);
      }

      const savedLocation = window.localStorage.getItem(LAST_VISITED_KEY);
      if (savedLocation) {
        const parsed = JSON.parse(savedLocation) as SavedReadingLocation;
        if (parsed?.actSlug && parsed?.chapterSlug) {
          setLastVisited(parsed);
        }
      }

      const savedVisited = window.localStorage.getItem(VISITED_LIST_KEY);
      if (savedVisited) {
        const parsedList = JSON.parse(savedVisited) as string[];
        if (Array.isArray(parsedList)) {
          setVisitedChapters(parsedList);
        }
      }
    } catch {
      // Ignore storage access or parse issues
    }
  }, []);

  const setTextScale = useCallback((scale: TextScale) => {
    setTextScaleState(scale);
    try {
      window.localStorage.setItem(TEXT_SCALE_KEY, scale);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const setLineRhythm = useCallback((rhythm: LineRhythm) => {
    setLineRhythmState(rhythm);
    try {
      window.localStorage.setItem(LINE_RHYTHM_KEY, rhythm);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const recordChapterProgress = useCallback(
    (location: Omit<SavedReadingLocation, "updatedAt">) => {
      const key = `${location.actSlug}/${location.chapterSlug}`;
      const record: SavedReadingLocation = {
        ...location,
        updatedAt: new Date().toISOString(),
      };

      setLastVisited(record);
      setVisitedChapters((prev) => {
        const next = prev.includes(key) ? prev : [...prev, key];
        try {
          window.localStorage.setItem(VISITED_LIST_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage restrictions
        }
        return next;
      });

      try {
        window.localStorage.setItem(LAST_VISITED_KEY, JSON.stringify(record));
      } catch {
        // Ignore storage restrictions
      }
    },
    []
  );

  return (
    <ReaderPreferencesContext.Provider
      value={{
        textScale,
        setTextScale,
        lineRhythm,
        setLineRhythm,
        lastVisited,
        visitedChapters,
        recordChapterProgress,
      }}
    >
      {children}
    </ReaderPreferencesContext.Provider>
  );
}

export function useReaderPreferences() {
  return useContext(ReaderPreferencesContext);
}
