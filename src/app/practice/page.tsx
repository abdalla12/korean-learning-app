'use client';
import { useState, useMemo, useCallback } from 'react';
import { sentences, getDailySentence, PracticeSentence } from '@/data/sentences';
import { useLanguage } from '@/context/LanguageContext';
import { speakKorean } from '@/lib/pronunciation';

export default function PracticePage() {
  const { t, lang } = useLanguage();
  const [mode, setMode] = useState<'daily' | 'all'>('daily');
  const [current, setCurrent] = useState(0);
  const [userSentence, setUserSentence] = useState('');
  const [result, setResult] = useState<'correct' | 'close' | 'incorrect' | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(0);

  const dailySentence = useMemo(() => getDailySentence(), []);
  const practiceSet = useMemo(() =>
    mode === 'daily' ? [dailySentence] : sentences.sort(() => Math.random() - 0.5).slice(0, 8),
    [mode, dailySentence]
  );

  const sentence = practiceSet[current];
  const meaning = lang === 'ar' ? sentence?.arabic : sentence?.english;

  const checkAnswer = useCallback(() => {
    if (!sentence) return;
    const cleaned = userSentence.trim().replace(/\s+/g, ' ');
    const target = sentence.korean.replace(/\./g, '').trim();
    const userClean = cleaned.replace(/\./g, '').trim();

    if (userClean === target) setResult('correct');
    else {
      const words = target.split(' ');
      const userWords = userClean.split(' ');
      const matchCount = words.filter((w) => userWords.includes(w)).length;
      setResult(matchCount >= words.length * 0.5 ? 'close' : 'incorrect');
    }
  }, [userSentence, sentence]);

  const handleNext = () => {
    setUserSentence(''); setResult(null); setShowHint(false);
    if (result === 'correct') setCompleted((p) => p + 1);
    if (current + 1 >= practiceSet.length) setCurrent(0);
    else setCurrent((p) => p + 1);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in">
      <div>
        <h1 className="heading-1">{t('practice.title')}</h1>
        <p className="body-text mt-1">{t('practice.subtitle')}</p>
      </div>

      {/* Mode toggle */}
      <div className="flex gap-2">
        <button onClick={() => { setMode('daily'); setCurrent(0); setResult(null); setUserSentence(''); }}
          className={`btn btn-sm ${mode === 'daily' ? 'btn-primary' : 'btn-secondary'}`}>
          {t('dash.daily_sentence')}
        </button>
        <button onClick={() => { setMode('all'); setCurrent(0); setResult(null); setUserSentence(''); }}
          className={`btn btn-sm ${mode === 'all' ? 'btn-primary' : 'btn-secondary'}`}>
          {lang === 'ar' ? 'تدريب حر' : 'Free Practice'}
        </button>
      </div>

      {mode === 'all' && (
        <div className="flex items-center gap-3">
          <span className="caption">{current + 1}/{practiceSet.length}</span>
          <div className="flex-1 progress-track"><div className="progress-fill" style={{ width: `${((current + 1) / practiceSet.length) * 100}%` }} /></div>
          <span className="caption text-success">{completed} correct</span>
        </div>
      )}

      {sentence && (
        <div className="card p-6 space-y-4 animate-scale-in">
          <p className="overline">{t('practice.build')}</p>
          <p className="text-lg font-semibold text-ink">{meaning}</p>
          <p className="caption italic">{sentence.grammarPoint}</p>

          {/* Hint: word bank */}
          {showHint && (
            <div className="card p-3 bg-surface-alt animate-slide-up">
              <p className="caption mb-2">{lang === 'ar' ? 'الكلمات:' : 'Word bank:'}</p>
              <div className="flex flex-wrap gap-1.5">
                {sentence.words.sort(() => Math.random() - 0.5).map((w, i) => (
                  <button key={i} onClick={() => setUserSentence((p) => p ? `${p} ${w.korean}` : w.korean)}
                    className="btn btn-sm btn-ghost border border-border font-normal korean-text">
                    <span>{w.korean}</span>
                    <span className="text-[10px] text-ink-muted ml-1">{lang === 'ar' ? w.arabic : w.english}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div>
            <textarea value={userSentence} onChange={(e) => setUserSentence(e.target.value)}
              className="input korean-text text-lg min-h-[60px] resize-none" rows={2}
              placeholder={lang === 'ar' ? 'اكتب الجملة الكورية هنا...' : 'Type the Korean sentence...'} disabled={!!result} />
          </div>

          {/* Result */}
          {result && (
            <div className={`p-3 rounded-lg text-sm animate-slide-up ${
              result === 'correct' ? 'bg-success-light text-success' :
              result === 'close' ? 'bg-warning-light text-warning' :
              'bg-error-light text-error'
            }`}>
              <p className="font-medium">
                {result === 'correct' ? (lang === 'ar' ? 'صحيح!' : 'Correct!') :
                 result === 'close' ? (lang === 'ar' ? 'قريب!' : 'Close!') :
                 (lang === 'ar' ? 'خطأ' : 'Incorrect')}
              </p>
              {result !== 'correct' && (
                <div className="mt-2">
                  <p className="text-xs opacity-70">{lang === 'ar' ? 'الإجابة الصحيحة:' : 'Correct answer:'}</p>
                  <p className="korean-text font-medium">{sentence.korean}</p>
                </div>
              )}
              <button onClick={() => speakKorean(sentence.korean)} className="btn btn-sm btn-ghost mt-2">
                {t('common.play')}
              </button>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2">
            {!showHint && !result && <button onClick={() => setShowHint(true)} className="btn btn-ghost btn-sm">{t('practice.hint')}</button>}
            {!result && <button onClick={checkAnswer} className="btn btn-primary" disabled={!userSentence.trim()}>{t('practice.submit')}</button>}
            {result && <button onClick={handleNext} className="btn btn-primary">{lang === 'ar' ? 'التالي' : 'Next'}</button>}
          </div>
        </div>
      )}
    </div>
  );
}
