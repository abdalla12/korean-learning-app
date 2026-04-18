'use client';
import { useLearning } from '@/context/LearningContext';
import { useLanguage } from '@/context/LanguageContext';
import { grammarLessons } from '@/data/grammar';
import { getOverallMastery, getLevelMastery } from '@/lib/progress';
import { getCardStats } from '@/lib/srs';
import { useMemo } from 'react';

export default function ProgressPage() {
  const { progress, srsState, isLoaded } = useLearning();
  const { t, lang } = useLanguage();
  const mastery = useMemo(() => getOverallMastery(progress, grammarLessons.length), [progress]);
  const srsStats = useMemo(() => getCardStats(srsState), [srsState]);
  const levels = useMemo(() => (['beginner', 'intermediate', 'advanced'] as const).map((l) => {
    const ids = grammarLessons.filter((g) => g.level === l).map((g) => g.id);
    return { level: l, mastery: getLevelMastery(progress, ids), total: ids.length };
  }), [progress]);

  const accuracy = progress.totalAnswers > 0 ? Math.round((progress.totalCorrectAnswers / progress.totalAnswers) * 100) : 0;

  const weeklyData = useMemo(() => {
    const days: { day: string; mins: number; date: string }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      days.push({ date: d.toISOString().split('T')[0], day: d.toLocaleDateString('en', { weekday: 'short' }), mins: progress.weeklyActivity[d.toISOString().split('T')[0]] || 0 });
    }
    return days;
  }, [progress]);
  const maxMins = Math.max(...weeklyData.map((d) => d.mins), 1);

  // Heatmap: last 12 weeks
  const heatmapData = useMemo(() => {
    const cells: { date: string; level: number }[] = [];
    for (let i = 83; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const ds = d.toISOString().split('T')[0];
      const mins = progress.weeklyActivity[ds] || 0;
      cells.push({ date: ds, level: mins === 0 ? 0 : mins < 5 ? 1 : mins < 15 ? 2 : mins < 30 ? 3 : 4 });
    }
    return cells;
  }, [progress]);

  if (!isLoaded) return <div className="text-center py-20"><p className="caption">{t('common.loading')}</p></div>;

  return (
    <div className="space-y-6 animate-in">
      <div><h1 className="heading-1">{t('progress.title')}</h1></div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 stagger">
        {[
          { label: t('dash.streak'), value: progress.dailyStreak },
          { label: lang === 'ar' ? 'أيام الدراسة' : 'Study Days', value: progress.totalStudyDays },
          { label: lang === 'ar' ? 'اختبارات' : 'Quizzes', value: progress.quizzesTaken },
          { label: t('dash.accuracy'), value: `${accuracy}%` },
        ].map((s) => (
          <div key={s.label} className="card p-4 animate-slide-up">
            <p className="caption">{s.label}</p>
            <p className="text-2xl font-bold text-ink mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Mastery ring */}
      <div className="card p-6">
        <h2 className="heading-3 mb-4">{t('progress.mastery')}</h2>
        <div className="flex items-center gap-8 flex-wrap">
          <div className="relative w-24 h-24">
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#F3F4F6" strokeWidth="8" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="#4F46E5" strokeWidth="8" strokeLinecap="round"
                strokeDasharray={`${mastery * 2.64} 264`} className="transition-all duration-1000" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-ink">{mastery}%</span>
            </div>
          </div>
          <div className="flex-1 space-y-1 body-text">
            <p>{Object.values(progress.lessonsCompleted).filter((l) => l.completed).length}/{grammarLessons.length} {lang === 'ar' ? 'دروس مكتملة' : 'lessons completed'}</p>
            <p>{srsStats.total} {lang === 'ar' ? 'بطاقة' : 'cards'} · {srsStats.mature} {lang === 'ar' ? 'متقنة' : 'mastered'}</p>
            <p>{srsStats.due} {lang === 'ar' ? 'مستحقة الآن' : 'due now'}</p>
          </div>
        </div>
      </div>

      {/* Levels */}
      <div className="card p-6">
        <h2 className="heading-3 mb-4">{t('progress.level_progress')}</h2>
        <div className="space-y-4">
          {levels.map((lv) => (
            <div key={lv.level}>
              <div className="flex items-center justify-between mb-1.5">
                <span className={`badge badge-${lv.level}`}>{lv.level}</span>
                <span className="caption font-semibold">{lv.mastery}%</span>
              </div>
              <div className="progress-track h-2"><div className="progress-fill h-2" style={{ width: `${lv.mastery}%` }} /></div>
              <p className="caption mt-1">{Math.round((lv.mastery / 100) * lv.total)}/{lv.total}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Activity chart */}
      <div className="card p-6">
        <h2 className="heading-3 mb-4">{t('progress.activity')}</h2>
        <div className="flex items-end gap-2 h-24">
          {weeklyData.map((d) => (
            <div key={d.date} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[10px] text-ink-muted">{d.mins}m</span>
              <div className="w-full rounded bg-surface-hover relative" style={{ height: '60px' }}>
                <div className="absolute bottom-0 w-full rounded bg-accent transition-all duration-500"
                  style={{ height: `${(d.mins / maxMins) * 100}%`, minHeight: d.mins > 0 ? '3px' : '0' }} />
              </div>
              <span className="text-[10px] text-ink-muted">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Heatmap */}
      <div className="card p-6">
        <h2 className="heading-3 mb-4">{lang === 'ar' ? 'خريطة النشاط' : 'Activity Heatmap'}</h2>
        <div className="flex flex-wrap gap-[3px]">
          {heatmapData.map((c) => (
            <div key={c.date} className={`w-3 h-3 rounded-sm heat-${c.level}`} title={`${c.date}: ${c.level}`} />
          ))}
        </div>
        <div className="flex items-center gap-1 mt-2">
          <span className="caption">{lang === 'ar' ? 'أقل' : 'Less'}</span>
          {[0,1,2,3,4].map((l) => <div key={l} className={`w-3 h-3 rounded-sm heat-${l}`} />)}
          <span className="caption">{lang === 'ar' ? 'أكثر' : 'More'}</span>
        </div>
      </div>

      {/* SRS */}
      <div className="card p-6">
        <h2 className="heading-3 mb-3">{t('progress.srs_stats')}</h2>
        <div className="grid grid-cols-4 gap-4 text-center">
          {[
            { label: lang === 'ar' ? 'الإجمالي' : 'Total', value: srsStats.total, cls: 'text-ink' },
            { label: lang === 'ar' ? 'مستحقة' : 'Due', value: srsStats.due, cls: 'text-warning' },
            { label: lang === 'ar' ? 'قيد التعلم' : 'Learning', value: srsStats.learning, cls: 'text-accent' },
            { label: lang === 'ar' ? 'متقنة' : 'Mastered', value: srsStats.mature, cls: 'text-success' },
          ].map((s) => (
            <div key={s.label}>
              <p className={`text-2xl font-bold ${s.cls}`}>{s.value}</p>
              <p className="caption">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
