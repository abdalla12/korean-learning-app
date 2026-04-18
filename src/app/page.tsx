'use client';

import { useLearning } from '@/context/LearningContext';
import { useLanguage } from '@/context/LanguageContext';
import { generateDailyPlan } from '@/lib/daily-plan';
import { getCardStats } from '@/lib/srs';
import { getOverallMastery } from '@/lib/progress';
import { grammarLessons } from '@/data/grammar';
import { getDailySentence } from '@/data/sentences';
import { speakKorean } from '@/lib/pronunciation';
import Link from 'next/link';
import { useMemo } from 'react';

export default function Dashboard() {
  const { srsState, progress, isLoaded } = useLearning();
  const { t, lang } = useLanguage();

  const plan = useMemo(() => generateDailyPlan(srsState, progress), [srsState, progress]);
  const srsStats = useMemo(() => getCardStats(srsState), [srsState]);
  const mastery = useMemo(() => getOverallMastery(progress, grammarLessons.length), [progress]);
  const dailySentence = useMemo(() => getDailySentence(), []);
  const completedLessons = Object.values(progress.lessonsCompleted).filter((l) => l.completed).length;
  const accuracy = progress.totalAnswers > 0 ? Math.round((progress.totalCorrectAnswers / progress.totalAnswers) * 100) : 0;

  if (!isLoaded) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <p className="caption">{t('common.loading')}</p>
    </div>
  );

  return (
    <div className="space-y-8 animate-in">
      {/* Header */}
      <div>
        <h1 className="heading-1">{t('dash.continue')}</h1>
        <p className="body-text mt-1">
          {lang === 'ar' ? 'واصل رحلتك في تعلم اللغة الكورية' : 'Pick up where you left off in your Korean journey'}
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 stagger">
        <StatBox label={t('dash.streak')} value={progress.dailyStreak} sub={lang === 'ar' ? 'يوم' : 'days'} />
        <StatBox label={t('dash.lessons_done')} value={completedLessons} sub={`/ ${grammarLessons.length}`} />
        <StatBox label={t('dash.words_learned')} value={srsStats.total} sub={lang === 'ar' ? 'كلمة' : 'words'} />
        <StatBox label={t('dash.accuracy')} value={`${accuracy}%`} sub={lang === 'ar' ? 'متوسط' : 'average'} />
      </div>

      {/* Sentence of the Day */}
      <div className="card p-5">
        <p className="overline mb-3">{t('dash.daily_sentence')}</p>
        <div className="flex items-start gap-3">
          <button
            onClick={() => speakKorean(dailySentence.korean)}
            className="mt-1 w-9 h-9 rounded-lg bg-accent-light text-accent flex items-center justify-center shrink-0 hover:bg-accent-muted transition"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M11.383 3.07C11.009 2.923 10.579 3 10.293 3.293L6.586 7H4c-1.103 0-2 .897-2 2v6c0 1.103.897 2 2 2h2.586l3.707 3.707c.188.188.442.293.707.293a1.001 1.001 0 00.383-1.923V3.07zM14 18l3.292-3.293a4 4 0 000-5.414L14 6v12z"/></svg>
          </button>
          <div className="flex-1">
            <p className="text-lg font-semibold text-ink korean-text">{dailySentence.korean}</p>
            <p className="body-text mt-1">{lang === 'ar' ? dailySentence.arabic : dailySentence.english}</p>
            <p className="caption mt-0.5 italic">{dailySentence.grammarPoint}</p>
          </div>
        </div>
      </div>

      {/* Today's Plan */}
      <div>
        <h2 className="heading-2 mb-3">{t('dash.todays_plan')}</h2>
        <div className="space-y-2 stagger">
          {plan.items.map((item, i) => (
            <Link key={item.id} href={item.link} className="no-underline">
              <div className="card-interactive p-4 flex items-center gap-4">
                <div className="w-9 h-9 rounded-lg bg-surface-hover flex items-center justify-center text-ink-secondary text-sm shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-ink truncate">{item.title}</p>
                  <p className="caption truncate">{item.description}</p>
                </div>
                <span className="caption shrink-0">{item.estimatedMinutes}m</span>
                <svg className="w-4 h-4 text-ink-faint shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" d="M9 5l7 7-7 7" /></svg>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {([
          { href: '/grammar', label: t('nav.grammar'), desc: lang === 'ar' ? '20 درساً' : '20 lessons' },
          { href: '/vocabulary', label: t('nav.vocabulary'), desc: lang === 'ar' ? '100 كلمة' : '100 words' },
          { href: '/memorize', label: t('nav.memorize'), desc: lang === 'ar' ? '3 مراحل' : '3 stages' },
          { href: '/practice', label: t('nav.practice'), desc: lang === 'ar' ? 'بناء الجمل' : 'Build sentences' },
        ]).map((q) => (
          <Link key={q.href} href={q.href} className="no-underline">
            <div className="card-interactive p-4 text-center">
              <p className="text-sm font-semibold text-ink">{q.label}</p>
              <p className="caption mt-0.5">{q.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function StatBox({ label, value, sub }: { label: string; value: number | string; sub: string }) {
  return (
    <div className="card p-4 animate-slide-up">
      <p className="caption">{label}</p>
      <p className="text-2xl font-bold text-ink mt-1">{value}</p>
      <p className="caption">{sub}</p>
    </div>
  );
}
