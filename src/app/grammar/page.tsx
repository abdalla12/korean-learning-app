'use client';
import { grammarLessons } from '@/data/grammar';
import { useLearning } from '@/context/LearningContext';
import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';
import { useState, useMemo } from 'react';

type Level = 'all' | 'beginner' | 'intermediate' | 'advanced';

export default function GrammarPage() {
  const [activeLevel, setActiveLevel] = useState<Level>('all');
  const { progress } = useLearning();
  const { t, lang } = useLanguage();

  const filtered = useMemo(() =>
    (activeLevel === 'all' ? grammarLessons : grammarLessons.filter((l) => l.level === activeLevel)).sort((a, b) => a.order - b.order),
    [activeLevel]
  );

  const levels: { key: Level; label: string }[] = [
    { key: 'all', label: t('grammar.all') },
    { key: 'beginner', label: t('grammar.beginner') },
    { key: 'intermediate', label: t('grammar.intermediate') },
    { key: 'advanced', label: t('grammar.advanced') },
  ];

  return (
    <div className="space-y-6 animate-in">
      <div>
        <h1 className="heading-1">{t('grammar.title')}</h1>
        <p className="body-text mt-1">{lang === 'ar' ? grammarLessons[0].descriptionAr && 'دروس القواعد الكورية المتوافقة مع KIIP' : t('grammar.subtitle')}</p>
      </div>

      <div className="flex gap-2">
        {levels.map((lv) => (
          <button key={lv.key} onClick={() => setActiveLevel(lv.key)}
            className={`btn btn-sm ${activeLevel === lv.key ? 'btn-primary' : 'btn-secondary'}`}>
            {lv.label}
          </button>
        ))}
      </div>

      <div className="space-y-1 stagger">
        {filtered.map((lesson, i) => {
          const completed = progress.lessonsCompleted[lesson.id]?.completed;
          const best = progress.lessonsCompleted[lesson.id]?.bestScore;
          return (
            <Link key={lesson.id} href={`/grammar/${lesson.id}`} className="no-underline">
              <div className="card-interactive px-5 py-4 flex items-center gap-4 animate-slide-up" style={{ animationDelay: `${i * 40}ms` }}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono font-semibold shrink-0 ${
                  completed ? 'bg-success-light text-success' : 'bg-surface-hover text-ink-secondary'
                }`}>
                  {completed ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" d="M5 13l4 4L19 7"/></svg>
                  ) : (
                    <span>{i + 1}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-ink truncate">{lesson.title}</p>
                    <span className={`badge badge-${lesson.level}`}>{lesson.level}</span>
                  </div>
                  <p className="caption truncate korean-text">{lesson.titleKorean}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {best !== undefined && best > 0 && <span className="caption text-success">{best}%</span>}
                  <svg className="w-4 h-4 text-ink-faint" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" d="M9 5l7 7-7 7"/></svg>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
