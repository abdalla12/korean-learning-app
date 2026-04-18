// Progress tracking system

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  completedAt?: string;
  quizScores: number[]; // Array of attempt percentages
  bestScore: number;
}

export interface ProgressState {
  lessonsCompleted: Record<string, LessonProgress>;
  dailyStreak: number;
  lastStudyDate: string;
  totalStudyDays: number;
  vocabMastered: number;
  quizzesTaken: number;
  totalCorrectAnswers: number;
  totalAnswers: number;
  weeklyActivity: Record<string, number>; // date -> minutes
}

const PROGRESS_STORAGE_KEY = 'korean-app-progress';

function getDefaultProgress(): ProgressState {
  return {
    lessonsCompleted: {},
    dailyStreak: 0,
    lastStudyDate: '',
    totalStudyDays: 0,
    vocabMastered: 0,
    quizzesTaken: 0,
    totalCorrectAnswers: 0,
    totalAnswers: 0,
    weeklyActivity: {},
  };
}

export function loadProgress(): ProgressState {
  if (typeof window === 'undefined') return getDefaultProgress();
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return getDefaultProgress();
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
}

export function updateStreak(state: ProgressState): ProgressState {
  const today = new Date().toISOString().split('T')[0];
  if (state.lastStudyDate === today) return state;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  let newStreak = state.dailyStreak;
  if (state.lastStudyDate === yesterdayStr) {
    newStreak += 1;
  } else if (state.lastStudyDate !== today) {
    newStreak = 1;
  }

  return {
    ...state,
    dailyStreak: newStreak,
    lastStudyDate: today,
    totalStudyDays: state.totalStudyDays + 1,
  };
}

export function markLessonComplete(state: ProgressState, lessonId: string): ProgressState {
  return {
    ...state,
    lessonsCompleted: {
      ...state.lessonsCompleted,
      [lessonId]: {
        ...state.lessonsCompleted[lessonId],
        lessonId,
        completed: true,
        completedAt: new Date().toISOString(),
        quizScores: state.lessonsCompleted[lessonId]?.quizScores || [],
        bestScore: state.lessonsCompleted[lessonId]?.bestScore || 0,
      },
    },
  };
}

export function recordQuizScore(
  state: ProgressState,
  lessonId: string,
  score: number,
  correct: number,
  total: number
): ProgressState {
  const existing = state.lessonsCompleted[lessonId] || {
    lessonId,
    completed: false,
    quizScores: [],
    bestScore: 0,
  };

  return {
    ...state,
    lessonsCompleted: {
      ...state.lessonsCompleted,
      [lessonId]: {
        ...existing,
        quizScores: [...existing.quizScores, score],
        bestScore: Math.max(existing.bestScore, score),
      },
    },
    quizzesTaken: state.quizzesTaken + 1,
    totalCorrectAnswers: state.totalCorrectAnswers + correct,
    totalAnswers: state.totalAnswers + total,
  };
}

export function logActivity(state: ProgressState, minutes: number): ProgressState {
  const today = new Date().toISOString().split('T')[0];
  return {
    ...state,
    weeklyActivity: {
      ...state.weeklyActivity,
      [today]: (state.weeklyActivity[today] || 0) + minutes,
    },
  };
}

export function getOverallMastery(state: ProgressState, totalLessons: number): number {
  const completed = Object.values(state.lessonsCompleted).filter((l) => l.completed).length;
  return totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;
}

export function getLevelMastery(
  state: ProgressState,
  lessonIds: string[]
): number {
  const completed = lessonIds.filter(
    (id) => state.lessonsCompleted[id]?.completed
  ).length;
  return lessonIds.length > 0 ? Math.round((completed / lessonIds.length) * 100) : 0;
}
