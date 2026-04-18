'use client';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useLearning } from '@/context/LearningContext';
import { grammarLessons } from '@/data/grammar';
import { getOverallMastery } from '@/lib/progress';
import { getCardStats } from '@/lib/srs';

export default function ProfilePage() {
  const { t, lang, setLang } = useLanguage();
  const { progress, srsState } = useLearning();
  const mastery = getOverallMastery(progress, grammarLessons.length);
  const srsStats = getCardStats(srsState);
  const [name] = useState('Guest User');

  return (
    <div className="max-w-lg mx-auto space-y-6 animate-in">
      <h1 className="heading-1">{t('nav.profile')}</h1>

      {/* Avatar & name */}
      <div className="card p-6 flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-accent-light text-accent flex items-center justify-center text-xl font-bold">{name[0]}</div>
        <div>
          <p className="heading-3">{name}</p>
          <p className="caption">guest@demo.com</p>
          <span className="badge bg-surface-hover text-ink-secondary mt-1">Free Plan</span>
        </div>
      </div>

      {/* Language */}
      <div className="card p-5">
        <p className="heading-3 mb-3">{lang === 'ar' ? 'لغة الواجهة' : 'Interface Language'}</p>
        <div className="flex gap-2">
          <button onClick={() => setLang('en')} className={`btn flex-1 ${lang === 'en' ? 'btn-primary' : 'btn-secondary'}`}>English</button>
          <button onClick={() => setLang('ar')} className={`btn flex-1 ${lang === 'ar' ? 'btn-primary' : 'btn-secondary'}`}>العربية</button>
        </div>
      </div>

      {/* Stats */}
      <div className="card p-5">
        <p className="heading-3 mb-3">{lang === 'ar' ? 'إحصائياتك' : 'Your Stats'}</p>
        <div className="grid grid-cols-2 gap-4">
          <div><p className="caption">{lang === 'ar' ? 'الإتقان' : 'Mastery'}</p><p className="text-xl font-bold text-ink">{mastery}%</p></div>
          <div><p className="caption">{t('dash.streak')}</p><p className="text-xl font-bold text-ink">{progress.dailyStreak}</p></div>
          <div><p className="caption">{lang === 'ar' ? 'إجمالي البطاقات' : 'Total Cards'}</p><p className="text-xl font-bold text-ink">{srsStats.total}</p></div>
          <div><p className="caption">{lang === 'ar' ? 'الدقة' : 'Accuracy'}</p><p className="text-xl font-bold text-ink">{progress.totalAnswers > 0 ? Math.round((progress.totalCorrectAnswers / progress.totalAnswers) * 100) : 0}%</p></div>
        </div>
      </div>

      {/* Subscription */}
      <div className="card p-5">
        <p className="heading-3 mb-2">{lang === 'ar' ? 'الاشتراك' : 'Subscription'}</p>
        <p className="body-text">{lang === 'ar' ? 'أنت حالياً على الخطة المجانية.' : "You're on the Free plan."}</p>
        <a href="/pricing" className="btn btn-primary mt-3">{t('pricing.upgrade')}</a>
      </div>

      {/* Danger */}
      <div className="card p-5 border-red-200">
        <p className="heading-3 text-error mb-2">{lang === 'ar' ? 'منطقة الخطر' : 'Danger Zone'}</p>
        <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="btn btn-danger btn-sm">
          {lang === 'ar' ? 'مسح كل البيانات' : 'Reset All Data'}
        </button>
      </div>
    </div>
  );
}
