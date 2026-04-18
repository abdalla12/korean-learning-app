'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { SRSState, SRSCard, SRSRating, loadSRSState, saveSRSState, createNewCard, reviewCard } from '@/lib/srs';
import { ProgressState, loadProgress, saveProgress, updateStreak, markLessonComplete, recordQuizScore, logActivity } from '@/lib/progress';

interface LearningContextType {
  // SRS
  srsState: SRSState;
  addCard: (id: string) => void;
  reviewSRSCard: (id: string, rating: SRSRating) => void;
  // Progress
  progress: ProgressState;
  completeLesson: (lessonId: string) => void;
  submitQuizScore: (lessonId: string, score: number, correct: number, total: number) => void;
  addActivity: (minutes: number) => void;
  // State
  isLoaded: boolean;
}

const LearningContext = createContext<LearningContextType | undefined>(undefined);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [srsState, setSRSState] = useState<SRSState>({ cards: {} });
  const [progress, setProgress] = useState<ProgressState>(loadProgress());
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const srs = loadSRSState();
    const prog = loadProgress();
    setSRSState(srs);
    setProgress(updateStreak(prog));
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) saveSRSState(srsState);
  }, [srsState, isLoaded]);

  useEffect(() => {
    if (isLoaded) saveProgress(progress);
  }, [progress, isLoaded]);

  const addCard = useCallback((id: string) => {
    setSRSState((prev) => {
      if (prev.cards[id]) return prev;
      return { cards: { ...prev.cards, [id]: createNewCard(id) } };
    });
  }, []);

  const reviewSRSCard = useCallback((id: string, rating: SRSRating) => {
    setSRSState((prev) => {
      const card = prev.cards[id];
      if (!card) return prev;
      const updated = reviewCard(card, rating);
      return { cards: { ...prev.cards, [id]: updated } };
    });
  }, []);

  const completeLesson = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const updated = markLessonComplete(prev, lessonId);
      return updateStreak(updated);
    });
  }, []);

  const submitQuizScore = useCallback(
    (lessonId: string, score: number, correct: number, total: number) => {
      setProgress((prev) => {
        const updated = recordQuizScore(prev, lessonId, score, correct, total);
        return updateStreak(updated);
      });
    },
    []
  );

  const addActivity = useCallback((minutes: number) => {
    setProgress((prev) => logActivity(prev, minutes));
  }, []);

  return (
    <LearningContext.Provider
      value={{
        srsState,
        addCard,
        reviewSRSCard,
        progress,
        completeLesson,
        submitQuizScore,
        addActivity,
        isLoaded,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used within LearningProvider');
  return ctx;
}
