'use client';
import { useState, useMemo, useCallback } from 'react';
import { vocabulary } from '@/data/vocabulary';
import { useLearning } from '@/context/LearningContext';
import { useLanguage } from '@/context/LanguageContext';
import { speakKorean } from '@/lib/pronunciation';

type Stage = 'see' | 'recall' | 'produce';

export default function MemorizePage() {
  const { addCard } = useLearning();
  const { t, lang } = useLanguage();
  const [stage, setStage] = useState<Stage>('see');
  const [wordIdx, setWordIdx] = useState(0);
  const [input, setInput] = useState('');
  const [result, setResult] = useState<'correct' | 'incorrect' | null>(null);
  const [sessionWords] = useState(() => vocabulary.sort(() => Math.random() - 0.5).slice(0, 10));
  const [completedCount, setCompletedCount] = useState(0);
  const [sessionDone, setSessionDone] = useState(false);

  const word = sessionWords[wordIdx];
  const meaning = lang === 'ar' ? word?.arabic : word?.english;

  const handleCheck = useCallback(() => {
    if (!word) return;
    const answer = input.trim();
    if (stage === 'recall') {
      const correct = answer.toLowerCase() === (lang === 'ar' ? word.arabic : word.english).toLowerCase();
      setResult(correct ? 'correct' : 'incorrect');
    } else {
      const correct = answer === word.korean;
      setResult(correct ? 'correct' : 'incorrect');
    }
  }, [input, word, stage, lang]);

  const handleNext = useCallback(() => {
    setInput(''); setResult(null);
    if (stage === 'see') { setStage('recall'); }
    else if (stage === 'recall') { setStage('produce'); }
    else {
      addCard(word.id);
      setCompletedCount((p) => p + 1);
      if (wordIdx + 1 >= sessionWords.length) { setSessionDone(true); }
      else { setWordIdx((p) => p + 1); setStage('see'); }
    }
  }, [stage, wordIdx, sessionWords.length, word, addCard]);

  if (sessionDone) return (
    <div className="max-w-md mx-auto text-center py-16 animate-in">
      <p className="text-4xl mb-4">✓</p>
      <h1 className="heading-1">Session Complete</h1>
      <p className="body-text mt-2">{completedCount} words memorized and added to your review deck.</p>
      <button onClick={() => { setSessionDone(false); setWordIdx(0); setStage('see'); setCompletedCount(0); }} className="btn btn-primary mt-6">New Session</button>
    </div>
  );

  const stageNum = stage === 'see' ? 1 : stage === 'recall' ? 2 : 3;

  return (
    <div className="max-w-lg mx-auto space-y-6 animate-in">
      <div>
        <h1 className="heading-1">{t('mem.title')}</h1>
        <p className="body-text mt-1">{t('mem.subtitle')}</p>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-3">
        <span className="caption">{wordIdx + 1}/{sessionWords.length}</span>
        <div className="flex-1 progress-track"><div className="progress-fill" style={{ width: `${((wordIdx) / sessionWords.length) * 100}%` }} /></div>
      </div>

      {/* Stage indicator */}
      <div className="flex gap-2">
        {(['see', 'recall', 'produce'] as Stage[]).map((s, i) => (
          <div key={s} className={`flex-1 h-1 rounded-full ${i < stageNum ? 'bg-accent' : 'bg-surface-hover'}`} />
        ))}
      </div>
      <p className="overline">{t(`mem.stage_${stage}`)}</p>

      {/* Card */}
      {stage === 'see' && (
        <div className="card p-8 text-center animate-scale-in">
          <h2 className="text-3xl font-bold korean-text text-ink">{word.korean}</h2>
          <p className="caption mt-1">{word.romanization}</p>
          <button onClick={() => speakKorean(word.korean)}
            className="mt-4 w-10 h-10 rounded-lg bg-accent-light text-accent flex items-center justify-center mx-auto hover:bg-accent-muted transition">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </button>
          <div className="divider my-5" />
          <p className="text-lg font-semibold text-ink">{meaning}</p>
          {lang === 'en' && <p className="body-text arabic-text mt-1">{word.arabic}</p>}
          {lang === 'ar' && <p className="body-text mt-1">{word.english}</p>}
          <div className="card p-3 mt-4 bg-surface-alt">
            <p className="text-sm korean-text text-ink">{word.exampleKorean}</p>
            <p className="caption mt-1">{lang === 'ar' ? word.exampleArabic : word.exampleEnglish}</p>
          </div>
          <button onClick={handleNext} className="btn btn-primary mt-6">{t('mem.got_it')}</button>
        </div>
      )}

      {stage === 'recall' && (
        <div className="card p-8 text-center animate-scale-in">
          <p className="caption mb-2">{lang === 'ar' ? 'ما معنى هذه الكلمة؟' : 'What does this mean?'}</p>
          <h2 className="text-3xl font-bold korean-text text-ink">{word.korean}</h2>
          <button onClick={() => speakKorean(word.korean)}
            className="mt-3 w-9 h-9 rounded-lg bg-accent-light text-accent flex items-center justify-center mx-auto hover:bg-accent-muted transition">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </button>
          <div className="mt-6 flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (result ? handleNext() : handleCheck())}
              className="input text-center" placeholder={lang === 'ar' ? 'اكتب المعنى...' : 'Type the meaning...'} disabled={!!result} />
          </div>
          {result && (
            <div className={`mt-3 text-sm font-medium ${result === 'correct' ? 'text-success' : 'text-error'}`}>
              {result === 'correct' ? t('mem.correct') : `${t('mem.incorrect')} → ${meaning}`}
            </div>
          )}
          <button onClick={result ? handleNext : handleCheck} className="btn btn-primary mt-4" disabled={!input.trim() && !result}>
            {result ? t('mem.next_word') : t('mem.check')}
          </button>
        </div>
      )}

      {stage === 'produce' && (
        <div className="card p-8 text-center animate-scale-in">
          <p className="caption mb-2">{lang === 'ar' ? 'اكتب هذه الكلمة بالكورية' : 'Type this word in Korean'}</p>
          <h2 className="text-2xl font-bold text-ink">{meaning}</h2>
          {lang === 'en' && <p className="body-text arabic-text mt-1">{word.arabic}</p>}
          {lang === 'ar' && <p className="body-text mt-1">{word.english}</p>}
          <div className="mt-6 flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (result ? handleNext() : handleCheck())}
              className="input text-center korean-text text-lg" placeholder="한국어..." disabled={!!result} />
          </div>
          {result && (
            <div className={`mt-3 text-sm font-medium ${result === 'correct' ? 'text-success' : 'text-error'}`}>
              {result === 'correct' ? t('mem.correct') : `${t('mem.incorrect')} → ${word.korean}`}
            </div>
          )}
          <button onClick={result ? handleNext : handleCheck} className="btn btn-primary mt-4" disabled={!input.trim() && !result}>
            {result ? (wordIdx + 1 >= sessionWords.length ? 'Finish' : t('mem.next_word')) : t('mem.check')}
          </button>
        </div>
      )}
    </div>
  );
}
