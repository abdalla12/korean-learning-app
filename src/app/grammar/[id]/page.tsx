'use client';
import { use, useState } from 'react';
import { getLessonById } from '@/data/grammar';
import { getQuizzesByLesson } from '@/data/quizzes';
import { useLearning } from '@/context/LearningContext';
import { useLanguage } from '@/context/LanguageContext';
import { getAIExplanation } from '@/lib/ai-explain';
import { speakKorean, speakKoreanSlow } from '@/lib/pronunciation';
import Link from 'next/link';

export default function LessonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const lesson = getLessonById(id);
  const { progress, completeLesson } = useLearning();
  const { t, lang } = useLanguage();
  const [showAI, setShowAI] = useState(false);
  const [aiText, setAiText] = useState('');

  if (!lesson) return (
    <div className="text-center py-20">
      <p className="heading-2">Lesson not found</p>
      <Link href="/grammar" className="btn btn-secondary mt-4">{t('common.back')}</Link>
    </div>
  );

  const isCompleted = progress.lessonsCompleted[lesson.id]?.completed;
  const quizCount = getQuizzesByLesson(lesson.id).length;
  const aiExplanation = getAIExplanation(lesson);

  const handleAI = () => {
    if (showAI) { setShowAI(false); return; }
    setShowAI(true);
    const full = `Simple Explanation:\n${aiExplanation.simple}\n\nAnalogy:\n${aiExplanation.analogy}\n\nMemory Tip:\n${aiExplanation.memoryTip}\n\nCommon Mistakes:\n${aiExplanation.commonMistakes}`;
    let i = 0; setAiText('');
    const int = setInterval(() => { if (i < full.length) { setAiText(full.slice(0, ++i)); } else clearInterval(int); }, 10);
  };

  const desc = lang === 'ar' ? lesson.descriptionAr : lesson.description;
  const expl = lang === 'ar' ? lesson.explanationAr : lesson.explanation;
  const tips = lang === 'ar' ? lesson.tipsAr : lesson.tips;

  return (
    <div className="max-w-3xl space-y-6 animate-in">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 caption">
        <Link href="/grammar" className="hover:text-ink transition">{t('grammar.title')}</Link>
        <span>/</span>
        <span className="text-ink font-medium">{lesson.title}</span>
      </div>

      {/* Header */}
      <div>
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <span className={`badge badge-${lesson.level} mb-2`}>{lesson.level} · L{lesson.levelNumber}</span>
            <h1 className="heading-1">{lesson.title}</h1>
            <p className="text-base text-accent font-medium korean-text mt-1">{lesson.titleKorean}</p>
            {lang === 'ar' && <p className="body-text arabic-text mt-1">{lesson.titleArabic}</p>}
          </div>
          {isCompleted && (
            <span className="badge bg-success-light text-success">
              <svg className="w-3.5 h-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" d="M5 13l4 4L19 7"/></svg>
              {t('grammar.completed')}
            </span>
          )}
        </div>
        <p className="body-text mt-3">{desc}</p>
      </div>

      <div className="divider" />

      {/* Explanation */}
      <section>
        <h2 className="heading-3 mb-2">{t('grammar.explanation')}</h2>
        <p className="body-text leading-relaxed">{expl}</p>
        <div className="card p-4 mt-3 bg-accent-light border-accent-muted">
          <p className="overline mb-1">{t('grammar.structure')}</p>
          <p className="text-sm font-mono font-medium text-ink">{lesson.structure}</p>
        </div>
        {lesson.conjugationNote && (
          <p className="caption mt-2 bg-warning-light text-warning p-3 rounded-lg border border-amber-200">{lesson.conjugationNote}</p>
        )}
      </section>

      {/* Examples */}
      <section>
        <h2 className="heading-3 mb-3">{t('grammar.examples')}</h2>
        <div className="space-y-2">
          {lesson.examples.map((ex, i) => (
            <div key={i} className="card p-4 flex items-start gap-3">
              <button onClick={() => speakKorean(ex.korean)}
                className="mt-0.5 w-8 h-8 rounded-lg bg-accent-light text-accent flex items-center justify-center shrink-0 hover:bg-accent-muted transition"
                aria-label={t('common.play')}>
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </button>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink korean-text">{ex.korean}</p>
                <p className="caption mt-0.5">{lang === 'ar' ? ex.arabic : ex.english}</p>
                <p className="caption italic">{ex.romanization}</p>
              </div>
              <button onClick={() => speakKoreanSlow(ex.korean)} className="btn btn-ghost btn-sm caption" title={t('common.slow')}>
                {t('common.slow')}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Tips */}
      <section>
        <h2 className="heading-3 mb-2">{t('grammar.tips')}</h2>
        <ul className="space-y-1.5">
          {tips.map((tip, i) => (
            <li key={i} className="body-text flex items-start gap-2">
              <span className="w-5 h-5 rounded bg-surface-hover text-ink-muted flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">{i + 1}</span>
              {tip}
            </li>
          ))}
        </ul>
      </section>

      {/* AI */}
      <div>
        <button onClick={handleAI} className="btn btn-secondary">{showAI ? 'Hide' : t('grammar.ai_explain')}</button>
        {showAI && (
          <div className="card p-5 mt-3 animate-slide-up border-l-2 border-l-accent">
            <pre className="text-sm text-ink-secondary whitespace-pre-wrap font-sans leading-relaxed">{aiText}<span className="animate-pulse text-accent">|</span></pre>
          </div>
        )}
      </div>

      <div className="divider" />

      {/* Actions */}
      <div className="flex flex-wrap gap-2 pb-4">
        {!isCompleted && <button onClick={() => completeLesson(lesson.id)} className="btn btn-success">{t('grammar.mark_complete')}</button>}
        {quizCount > 0 && <Link href={`/quiz?lesson=${lesson.id}`} className="btn btn-primary">{t('quiz.title')} ({quizCount})</Link>}
        <Link href="/grammar" className="btn btn-ghost">{t('common.back')}</Link>
      </div>
    </div>
  );
}
