'use client';
import { useState, useMemo, useCallback } from 'react';
import { vocabulary, getCategories, VocabItem } from '@/data/vocabulary';
import { useLearning } from '@/context/LearningContext';
import { useLanguage } from '@/context/LanguageContext';
import { speakKorean, speakKoreanSlow } from '@/lib/pronunciation';

export default function VocabularyPage() {
  const { addCard, srsState } = useLearning();
  const { t, lang } = useLanguage();
  const categories = useMemo(() => getCategories(), []);
  const [activeCat, setActiveCat] = useState('All');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [level, setLevel] = useState('all');

  const filtered = useMemo(() => {
    let r = vocabulary;
    if (activeCat !== 'All') r = r.filter((v) => v.category === activeCat);
    if (level !== 'all') r = r.filter((v) => v.level === level);
    return r;
  }, [activeCat, level]);

  const card = filtered[idx] || null;
  const next = useCallback(() => { setFlipped(false); setTimeout(() => setIdx((p) => (p + 1) % filtered.length), 150); }, [filtered.length]);
  const prev = useCallback(() => { setFlipped(false); setTimeout(() => setIdx((p) => (p === 0 ? filtered.length - 1 : p - 1)), 150); }, [filtered.length]);

  return (
    <div className="space-y-6 animate-in">
      <div>
        <h1 className="heading-1">{t('vocab.title')}</h1>
        <p className="body-text mt-1">{t('vocab.flip')}</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'beginner', 'intermediate', 'advanced'].map((l) => (
          <button key={l} onClick={() => { setLevel(l); setIdx(0); setFlipped(false); }}
            className={`btn btn-sm ${level === l ? 'btn-primary' : 'btn-secondary'}`}>
            {l === 'all' ? t('grammar.all') : t(`grammar.${l}`)}
          </button>
        ))}
      </div>
      <div className="flex gap-1.5 flex-wrap">
        <button onClick={() => { setActiveCat('All'); setIdx(0); setFlipped(false); }}
          className={`btn btn-sm ${activeCat === 'All' ? 'bg-ink text-white' : 'btn-ghost'}`}>All</button>
        {categories.map((c) => (
          <button key={c} onClick={() => { setActiveCat(c); setIdx(0); setFlipped(false); }}
            className={`btn btn-sm ${activeCat === c ? 'bg-ink text-white' : 'btn-ghost'}`}>{c}</button>
        ))}
      </div>

      <p className="caption">{filtered.length > 0 ? idx + 1 : 0} {t('vocab.card_of')} {filtered.length}</p>

      {card ? (
        <div className="flex flex-col items-center">
          <div className="flip-container w-full max-w-md cursor-pointer" onClick={() => setFlipped(!flipped)}>
            <div className={`flip-card relative w-full ${flipped ? 'flipped' : ''}`} style={{ minHeight: '280px' }}>
              {/* Front */}
              <div className="flip-front absolute inset-0 card p-8 flex flex-col items-center justify-center text-center">
                <span className={`badge badge-${card.level} mb-4`}>{card.category}</span>
                <h2 className="text-4xl font-bold text-ink korean-text">{card.korean}</h2>
                <p className="caption mt-2">{card.romanization}</p>
                <button onClick={(e) => { e.stopPropagation(); speakKorean(card.korean); }}
                  className="mt-5 w-10 h-10 rounded-lg bg-accent-light text-accent flex items-center justify-center hover:bg-accent-muted transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </button>
                <p className="caption mt-4">{t('vocab.flip')}</p>
              </div>

              {/* Back */}
              <div className="flip-back absolute inset-0 card p-8 flex flex-col items-center justify-center text-center bg-accent-light">
                <h2 className="text-2xl font-bold text-ink">{lang === 'ar' ? card.arabic : card.english}</h2>
                {lang === 'ar' && <p className="body-text mt-1">{card.english}</p>}
                {lang === 'en' && <p className="body-text arabic-text mt-1">{card.arabic}</p>}
                <div className="card p-3 mt-4 w-full bg-white">
                  <p className="text-sm text-ink korean-text">{card.exampleKorean}</p>
                  <p className="caption mt-1">{lang === 'ar' ? card.exampleArabic : card.exampleEnglish}</p>
                </div>
                <button onClick={(e) => { e.stopPropagation(); addCard(card.id); }}
                  className={`btn btn-sm mt-4 ${srsState.cards[card.id] ? 'btn-success' : 'btn-primary'}`}>
                  {srsState.cards[card.id] ? t('vocab.in_deck') : t('vocab.add_review')}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-6">
            <button onClick={prev} className="btn btn-secondary">{t('vocab.prev')}</button>
            <button onClick={() => speakKoreanSlow(card.korean)} className="btn btn-ghost">{t('common.slow')}</button>
            <button onClick={next} className="btn btn-primary">{t('vocab.next')}</button>
          </div>
        </div>
      ) : (
        <div className="card p-12 text-center"><p className="body-text">No words match filter.</p></div>
      )}
    </div>
  );
}
