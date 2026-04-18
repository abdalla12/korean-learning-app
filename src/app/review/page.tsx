'use client';
import { useMemo, useState, useCallback } from 'react';
import { useLearning } from '@/context/LearningContext';
import { useLanguage } from '@/context/LanguageContext';
import { vocabulary } from '@/data/vocabulary';
import { getDueCards, SRSRating } from '@/lib/srs';
import { speakKorean } from '@/lib/pronunciation';

export default function ReviewPage() {
  const { srsState, reviewSRSCard, addCard } = useLearning();
  const { t, lang } = useLanguage();
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);
  const [reviewed, setReviewed] = useState(0);

  const due = useMemo(() => getDueCards(srsState), [srsState]);
  const card = due[idx];
  const vocab = card ? vocabulary.find((v) => v.id === card.id) : null;

  const rate = useCallback((r: SRSRating) => {
    if (!card) return;
    reviewSRSCard(card.id, r);
    setReviewed((p) => p + 1);
    setFlipped(false);
    setTimeout(() => { if (idx + 1 >= due.length) setDone(true); else setIdx((p) => p + 1); }, 150);
  }, [card, idx, due.length, reviewSRSCard]);

  if (Object.keys(srsState.cards).length === 0) return (
    <div className="max-w-md mx-auto text-center py-16 animate-in">
      <h1 className="heading-1">{t('review.title')}</h1>
      <p className="body-text mt-2">{t('review.no_cards')}</p>
      <button onClick={() => vocabulary.slice(0, 20).forEach((v) => addCard(v.id))} className="btn btn-primary mt-6">{t('review.add_starter')}</button>
    </div>
  );

  if (due.length === 0 || done) return (
    <div className="max-w-md mx-auto text-center py-16 animate-in">
      <h1 className="heading-1">{done ? t('review.session_done') : t('review.title')}</h1>
      <p className="body-text mt-2">{done ? `${reviewed} cards reviewed` : 'All caught up!'}</p>
      {done && <button onClick={() => { setDone(false); setIdx(0); setReviewed(0); }} className="btn btn-primary mt-6">New Session</button>}
    </div>
  );

  const ratings: { r: SRSRating; label: string; cls: string }[] = [
    { r: 1, label: t('review.again'), cls: 'bg-error-light text-error border-red-200 hover:bg-red-100' },
    { r: 2, label: t('review.hard'), cls: 'bg-warning-light text-warning border-amber-200 hover:bg-amber-100' },
    { r: 4, label: t('review.good'), cls: 'bg-success-light text-success border-green-200 hover:bg-green-100' },
    { r: 5, label: t('review.easy'), cls: 'bg-accent-light text-accent border-indigo-200 hover:bg-indigo-100' },
  ];

  return (
    <div className="max-w-lg mx-auto space-y-5 animate-in">
      <div className="flex items-center justify-between">
        <h1 className="heading-2">{t('review.title')}</h1>
        <span className="caption">{idx + 1}/{due.length}</span>
      </div>
      <div className="progress-track"><div className="progress-fill" style={{ width: `${((idx + 1) / due.length) * 100}%` }} /></div>

      {vocab && (
        <div className="flip-container cursor-pointer" onClick={() => setFlipped(!flipped)}>
          <div className={`flip-card relative w-full ${flipped ? 'flipped' : ''}`} style={{ minHeight: '260px' }}>
            <div className="flip-front absolute inset-0 card p-8 flex flex-col items-center justify-center text-center">
              <h2 className="text-3xl font-bold korean-text text-ink">{vocab.korean}</h2>
              <p className="caption mt-1">{vocab.romanization}</p>
              <button onClick={(e) => { e.stopPropagation(); speakKorean(vocab.korean); }}
                className="mt-4 w-10 h-10 rounded-lg bg-accent-light text-accent flex items-center justify-center hover:bg-accent-muted transition">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </button>
              <p className="caption mt-4">{t('vocab.flip')}</p>
            </div>
            <div className="flip-back absolute inset-0 card p-8 flex flex-col items-center justify-center text-center bg-accent-light">
              <h2 className="text-xl font-bold text-ink">{lang === 'ar' ? vocab.arabic : vocab.english}</h2>
              {lang === 'en' && <p className="body-text arabic-text mt-1">{vocab.arabic}</p>}
              {lang === 'ar' && <p className="body-text mt-1">{vocab.english}</p>}
              <div className="card p-3 mt-4 w-full bg-white">
                <p className="text-sm korean-text text-ink">{vocab.exampleKorean}</p>
                <p className="caption mt-1">{lang === 'ar' ? vocab.exampleArabic : vocab.exampleEnglish}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {flipped && (
        <div className="animate-slide-up space-y-3">
          <p className="caption text-center">{t('review.how_well')}</p>
          <div className="grid grid-cols-4 gap-2">
            {ratings.map(({ r, label, cls }) => (
              <button key={r} onClick={() => rate(r)} className={`btn p-3 text-center border ${cls}`}>
                <span className="text-xs font-semibold">{label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
