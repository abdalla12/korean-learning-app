// SM-2 Spaced Repetition Algorithm Implementation

export interface SRSCard {
  id: string;
  easeFactor: number; // starts at 2.5
  interval: number; // days until next review
  repetitions: number;
  nextReview: string; // ISO date string
  lastReview?: string;
}

export type SRSRating = 0 | 1 | 2 | 3 | 4 | 5;
// 0 = complete blackout, 1 = wrong, 2 = hard, 3 = okay, 4 = good, 5 = easy

export interface SRSState {
  cards: Record<string, SRSCard>;
}

const INITIAL_EASE = 2.5;
const MIN_EASE = 1.3;

export function createNewCard(id: string): SRSCard {
  return {
    id,
    easeFactor: INITIAL_EASE,
    interval: 0,
    repetitions: 0,
    nextReview: new Date().toISOString().split('T')[0],
  };
}

export function reviewCard(card: SRSCard, rating: SRSRating): SRSCard {
  const now = new Date().toISOString().split('T')[0];
  let { easeFactor, interval, repetitions } = card;

  if (rating < 3) {
    // Failed — reset
    repetitions = 0;
    interval = 1;
  } else {
    // Passed
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions += 1;
  }

  // Update ease factor
  easeFactor = easeFactor + (0.1 - (5 - rating) * (0.08 + (5 - rating) * 0.02));
  if (easeFactor < MIN_EASE) easeFactor = MIN_EASE;

  // Calculate next review date
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + interval);

  return {
    id: card.id,
    easeFactor: Math.round(easeFactor * 100) / 100,
    interval,
    repetitions,
    nextReview: nextDate.toISOString().split('T')[0],
    lastReview: now,
  };
}

export function getDueCards(state: SRSState): SRSCard[] {
  const today = new Date().toISOString().split('T')[0];
  return Object.values(state.cards).filter(
    (card) => card.nextReview <= today
  );
}

export function getCardStats(state: SRSState) {
  const cards = Object.values(state.cards);
  const today = new Date().toISOString().split('T')[0];
  const due = cards.filter((c) => c.nextReview <= today).length;
  const learning = cards.filter((c) => c.repetitions > 0 && c.repetitions < 3).length;
  const mature = cards.filter((c) => c.repetitions >= 3).length;
  const newCards = cards.filter((c) => c.repetitions === 0).length;

  return { total: cards.length, due, learning, mature, new: newCards };
}

// LocalStorage persistence
const SRS_STORAGE_KEY = 'korean-app-srs';

export function loadSRSState(): SRSState {
  if (typeof window === 'undefined') return { cards: {} };
  try {
    const raw = localStorage.getItem(SRS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { cards: {} };
}

export function saveSRSState(state: SRSState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(state));
}
