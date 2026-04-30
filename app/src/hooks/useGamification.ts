import { useState, useCallback, useEffect } from 'react';

export interface BookProgress {
  completedChapters: number[];
  totalXP: number;
  lastStudied: string; // ISO date string
}

export interface ChapterRating {
  chapterId: string;
  rating: 'again' | 'hard' | 'good' | 'easy';
  timestamp: string;
}

export interface GamificationState {
  xp: number;
  level: number;
  streak: number;
  bookProgress: Record<string, BookProgress>;
  chapterRatings: ChapterRating[];
  lastStudyDate: string;
}

const STORAGE_KEY = 'booklevel-progress';

const XP_VALUES = {
  again: 5,
  hard: 10,
  good: 15,
  easy: 20,
} as const;

function getDefaultState(): GamificationState {
  return {
    xp: 0,
    level: 1,
    streak: 0,
    bookProgress: {},
    chapterRatings: [],
    lastStudyDate: '',
  };
}

function loadState(): GamificationState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...getDefaultState(), ...JSON.parse(raw) };
    }
  } catch {
    // ignore
  }
  return getDefaultState();
}

function saveState(state: GamificationState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

function calculateLevel(xp: number): number {
  return Math.max(1, Math.ceil(xp / 100));
}

function isConsecutiveDay(prevDate: string): boolean {
  if (!prevDate) return false;
  const prev = new Date(prevDate);
  const now = new Date();
  const diffMs = now.getTime() - prev.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays >= 0.5 && diffDays <= 2;
}

function isSameDay(d1: string, d2: string): boolean {
  if (!d1 || !d2) return false;
  const date1 = new Date(d1).toDateString();
  const date2 = new Date(d2).toDateString();
  return date1 === date2;
}

export function useGamification() {
  const [state, setState] = useState<GamificationState>(loadState);

  // Persist on change
  useEffect(() => {
    saveState(state);
  }, [state]);

  const awardXP = useCallback(
    (amount: number, bookSlug?: string, chapterNumber?: number): number => {
      setState((prev) => {
        const newXP = prev.xp + amount;
        const newLevel = calculateLevel(newXP);

        // Update streak
        const today = new Date().toISOString();
        let newStreak = prev.streak;
        if (!isSameDay(prev.lastStudyDate, today)) {
          if (isConsecutiveDay(prev.lastStudyDate)) {
            newStreak = prev.streak + 1;
          } else if (!prev.lastStudyDate) {
            newStreak = 1;
          } else {
            newStreak = 1; // reset streak
          }
        }

        const newState: GamificationState = {
          ...prev,
          xp: newXP,
          level: newLevel,
          streak: newStreak,
          lastStudyDate: today,
        };

        // Update book progress
        if (bookSlug) {
          const bp = prev.bookProgress[bookSlug] || {
            completedChapters: [],
            totalXP: 0,
            lastStudied: today,
          };
          newState.bookProgress = {
            ...prev.bookProgress,
            [bookSlug]: {
              ...bp,
              totalXP: bp.totalXP + amount,
              lastStudied: today,
              completedChapters: chapterNumber
                ? Array.from(new Set([...bp.completedChapters, chapterNumber]))
                : bp.completedChapters,
            },
          };
        }

        return newState;
      });
      return amount;
    },
    []
  );

  const rateChapter = useCallback(
    (
      bookSlug: string,
      chapterNumber: number,
      rating: 'again' | 'hard' | 'good' | 'easy'
    ) => {
      const xpGained = XP_VALUES[rating];
      setState((prev) => {
        const today = new Date().toISOString();
        const newRating: ChapterRating = {
          chapterId: `${bookSlug}-ch${chapterNumber}`,
          rating,
          timestamp: today,
        };

        // Update streak
        let newStreak = prev.streak;
        if (!isSameDay(prev.lastStudyDate, today)) {
          if (isConsecutiveDay(prev.lastStudyDate)) {
            newStreak = prev.streak + 1;
          } else if (!prev.lastStudyDate) {
            newStreak = 1;
          } else {
            newStreak = 1;
          }
        }

        const newXP = prev.xp + xpGained;
        const bp = prev.bookProgress[bookSlug] || {
          completedChapters: [],
          totalXP: 0,
          lastStudied: today,
        };

        return {
          ...prev,
          xp: newXP,
          level: calculateLevel(newXP),
          streak: newStreak,
          lastStudyDate: today,
          chapterRatings: [...prev.chapterRatings, newRating],
          bookProgress: {
            ...prev.bookProgress,
            [bookSlug]: {
              ...bp,
              totalXP: bp.totalXP + xpGained,
              lastStudied: today,
              completedChapters: Array.from(
                new Set([...bp.completedChapters, chapterNumber])
              ),
            },
          },
        };
      });
      return xpGained;
    },
    []
  );

  const isChapterCompleted = useCallback(
    (bookSlug: string, chapterNumber: number): boolean => {
      const bp = state.bookProgress[bookSlug];
      return bp ? bp.completedChapters.includes(chapterNumber) : false;
    },
    [state.bookProgress]
  );

  const getBookCompletionPercent = useCallback(
    (bookSlug: string, totalChapters: number): number => {
      const bp = state.bookProgress[bookSlug];
      if (!bp) return 0;
      return Math.round((bp.completedChapters.length / totalChapters) * 100);
    },
    [state.bookProgress]
  );

  const getBookXP = useCallback(
    (bookSlug: string): number => {
      return state.bookProgress[bookSlug]?.totalXP || 0;
    },
    [state.bookProgress]
  );

  return {
    state,
    awardXP,
    rateChapter,
    isChapterCompleted,
    getBookCompletionPercent,
    getBookXP,
    xpValues: XP_VALUES,
  };
}
