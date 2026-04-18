// Daily Learning Plan Generator

import { grammarLessons } from '@/data/grammar';
import { getDueCards, SRSState } from '@/lib/srs';
import { ProgressState } from '@/lib/progress';
import { getQuizzesByLesson } from '@/data/quizzes';

export interface PlanItem {
  id: string;
  type: 'review' | 'lesson' | 'quiz' | 'vocab';
  title: string;
  description: string;
  estimatedMinutes: number;
  link: string;
  priority: number;
  icon: string;
}

export interface DailyPlan {
  greeting: string;
  totalMinutes: number;
  items: PlanItem[];
  motivationalQuote: string;
}

const greetings = [
  '화이팅! 오늘도 열심히 공부해요! 💪',
  '좋은 하루 보내세요! Let\'s learn! 🌟',
  '오늘도 한국어 공부 시작! 📚',
  '매일 조금씩, 큰 변화를 만들어요! 🚀',
  '한 걸음씩! One step at a time! 🎯',
];

const quotes = [
  '"The limits of my language mean the limits of my world." — Wittgenstein',
  '"시작이 반이다" — Starting is half the battle (Korean proverb)',
  '"A different language is a different vision of life." — Fellini',
  '"천리 길도 한 걸음부터" — A journey of a thousand miles begins with a single step',
  '"꾸준히 하면 된다" — If you do it consistently, you can do it',
  '"Practice makes perfect. 연습이 완벽을 만들어요!"',
];

export function generateDailyPlan(
  srsState: SRSState,
  progressState: ProgressState
): DailyPlan {
  const items: PlanItem[] = [];
  let priority = 0;

  // 1. SRS reviews (highest priority)
  const dueCards = getDueCards(srsState);
  if (dueCards.length > 0) {
    items.push({
      id: 'review-due',
      type: 'review',
      title: `Review ${dueCards.length} due card${dueCards.length > 1 ? 's' : ''}`,
      description: `You have ${dueCards.length} vocabulary card${dueCards.length > 1 ? 's' : ''} ready for review. Don't break the chain!`,
      estimatedMinutes: Math.max(5, Math.ceil(dueCards.length * 0.5)),
      link: '/review',
      priority: priority++,
      icon: '🔄',
    });
  }

  // 2. Next uncompleted lesson
  const completedIds = new Set(
    Object.keys(progressState.lessonsCompleted).filter(
      (id) => progressState.lessonsCompleted[id]?.completed
    )
  );
  const nextLesson = grammarLessons
    .sort((a, b) => a.order - b.order)
    .find((l) => !completedIds.has(l.id));

  if (nextLesson) {
    items.push({
      id: `lesson-${nextLesson.id}`,
      type: 'lesson',
      title: `Learn: ${nextLesson.title}`,
      description: `${nextLesson.titleKorean} — ${nextLesson.description}`,
      estimatedMinutes: 15,
      link: `/grammar/${nextLesson.id}`,
      priority: priority++,
      icon: '📖',
    });
  }

  // 3. Quiz for a completed lesson with no perfect score
  const needsQuizPractice = grammarLessons.find((lesson) => {
    const progress = progressState.lessonsCompleted[lesson.id];
    if (!progress?.completed) return false;
    const quizzes = getQuizzesByLesson(lesson.id);
    if (quizzes.length === 0) return false;
    return !progress.bestScore || progress.bestScore < 100;
  });

  if (needsQuizPractice) {
    items.push({
      id: `quiz-${needsQuizPractice.id}`,
      type: 'quiz',
      title: `Quiz: ${needsQuizPractice.title}`,
      description: `Improve your score on this lesson's quiz!`,
      estimatedMinutes: 10,
      link: `/quiz?lesson=${needsQuizPractice.id}`,
      priority: priority++,
      icon: '✍️',
    });
  }

  // 4. Vocabulary study
  items.push({
    id: 'vocab-daily',
    type: 'vocab',
    title: 'Study 10 vocabulary words',
    description: 'Review flashcards and learn new words with pronunciation.',
    estimatedMinutes: 10,
    link: '/vocabulary',
    priority: priority++,
    icon: '🔤',
  });

  const totalMinutes = items.reduce((sum, item) => sum + item.estimatedMinutes, 0);

  return {
    greeting: greetings[Math.floor(Math.random() * greetings.length)],
    totalMinutes,
    items,
    motivationalQuote: quotes[Math.floor(Math.random() * quotes.length)],
  };
}
