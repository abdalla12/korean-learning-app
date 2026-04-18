'use client';
import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { quizQuestions, getQuizzesByLesson } from '@/data/quizzes';
import { grammarLessons } from '@/data/grammar';
import { useLearning } from '@/context/LearningContext';
import { useLanguage } from '@/context/LanguageContext';

function QuizContent() {
  const searchParams = useSearchParams();
  const pre = searchParams.get('lesson');
  const { submitQuizScore } = useLearning();
  const { t, lang } = useLanguage();
  const [sel, setSel] = useState(pre || '');
  const [started, setStarted] = useState(!!pre);
  const [cur, setCur] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [feedback, setFeedback] = useState(false);
  const [fill, setFill] = useState('');
  const [done, setDone] = useState(false);

  const qs = useMemo(() => (sel ? getQuizzesByLesson(sel) : []), [sel]);
  const q = qs[cur];
  const lessonsQ = useMemo(() => {
    const ids = [...new Set(quizQuestions.map((q) => q.lessonId))];
    return ids.map((id) => { const l = grammarLessons.find((x) => x.id === id); return l ? { ...l, count: getQuizzesByLesson(id).length } : null; }).filter(Boolean) as (typeof grammarLessons[0] & { count: number })[];
  }, []);

  const pickAnswer = (a: string) => { if (feedback) return; setAnswers([...answers, a]); setFeedback(true); };
  const submitFill = () => { if (feedback || !fill.trim()) return; setAnswers([...answers, fill.trim()]); setFeedback(true); };
  const next = () => {
    setFeedback(false); setFill('');
    if (cur + 1 >= qs.length) {
      const c = answers.filter((a, i) => a === qs[i].correctAnswer).length;
      submitQuizScore(sel, Math.round((c / qs.length) * 100), c, qs.length);
      setDone(true);
    } else setCur(cur + 1);
  };
  const restart = () => { setCur(0); setAnswers([]); setFeedback(false); setFill(''); setDone(false); };

  if (!started || !sel) return (
    <div className="space-y-6 animate-in">
      <div><h1 className="heading-1">{t('quiz.title')}</h1><p className="body-text mt-1">{t('quiz.select_lesson')}</p></div>
      <div className="space-y-1 stagger">
        {lessonsQ.map((l, i) => (
          <button key={l.id} onClick={() => { setSel(l.id); setStarted(true); }}
            className="card-interactive px-5 py-4 flex items-center gap-4 w-full text-left animate-slide-up" style={{ animationDelay: `${i * 40}ms` }}>
            <div className="flex-1">
              <div className="flex items-center gap-2"><p className="text-sm font-medium text-ink">{l.title}</p><span className={`badge badge-${l.level}`}>{l.level}</span></div>
              <p className="caption korean-text">{l.titleKorean}</p>
            </div>
            <span className="caption">{l.count} {t('quiz.questions')}</span>
            <svg className="w-4 h-4 text-ink-faint" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" d="M9 5l7 7-7 7"/></svg>
          </button>
        ))}
      </div>
    </div>
  );

  if (done) {
    const c = answers.filter((a, i) => a === qs[i].correctAnswer).length;
    const score = Math.round((c / qs.length) * 100);
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-in">
        <div className="card p-8 text-center">
          <h2 className="heading-1">{t('quiz.complete')}</h2>
          <p className={`text-5xl font-bold mt-4 ${score >= 80 ? 'text-success' : score >= 50 ? 'text-warning' : 'text-error'}`}>{score}%</p>
          <p className="body-text mt-2">{c}/{qs.length} correct</p>
        </div>
        <div className="space-y-1">
          {qs.map((q, i) => { const ok = answers[i] === q.correctAnswer; return (
            <div key={q.id} className={`card p-4 border-l-2 ${ok ? 'border-l-success' : 'border-l-error'}`}>
              <p className="text-sm text-ink">{q.question}</p>
              <p className="caption mt-1">
                {lang === 'ar' ? 'إجابتك:' : 'Your answer:'} <span className={ok ? 'text-success font-medium' : 'text-error font-medium'}>{answers[i]}</span>
                {!ok && <span className="text-success font-medium"> → {q.correctAnswer}</span>}
              </p>
            </div>
          ); })}
        </div>
        <div className="flex gap-2">
          <button onClick={restart} className="btn btn-primary">{t('quiz.try_again')}</button>
          <button onClick={() => { setStarted(false); setSel(''); restart(); }} className="btn btn-secondary">{t('common.back')}</button>
        </div>
      </div>
    );
  }

  const isOk = feedback && answers[cur] === q.correctAnswer;
  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-in">
      <div className="flex items-center gap-3">
        <span className="caption">{cur + 1}/{qs.length}</span>
        <div className="flex-1 progress-track"><div className="progress-fill" style={{ width: `${((cur + 1) / qs.length) * 100}%` }} /></div>
      </div>
      <div className="card p-5">
        <p className="overline">{q.type === 'mcq' ? 'Multiple Choice' : 'Fill in the Blank'}</p>
        <h2 className="heading-3 mt-2">{q.question}</h2>
      </div>
      {q.type === 'mcq' ? (
        <div className="space-y-2">
          {q.options?.map((o, i) => {
            let cls = 'card-interactive p-4 w-full text-left text-sm font-medium text-ink';
            if (feedback) {
              if (o === q.correctAnswer) cls = 'card p-4 w-full text-left text-sm font-medium bg-success-light text-success border-green-200';
              else if (o === answers[cur]) cls = 'card p-4 w-full text-left text-sm font-medium bg-error-light text-error border-red-200';
              else cls = 'card p-4 w-full text-left text-sm text-ink-muted';
            }
            return <button key={i} onClick={() => pickAnswer(o)} className={cls} disabled={feedback}>{o}</button>;
          })}
        </div>
      ) : (
        <div className="card p-4">
          <div className="flex gap-2">
            <input value={fill} onChange={(e) => setFill(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submitFill()} className="input korean-text" placeholder="..." disabled={feedback} />
            <button onClick={submitFill} className="btn btn-primary" disabled={feedback}>{t('mem.check')}</button>
          </div>
          {feedback && <p className={`mt-2 text-sm font-medium ${isOk ? 'text-success' : 'text-error'}`}>{isOk ? '✓' : `→ ${q.correctAnswer}`}</p>}
        </div>
      )}
      {feedback && (
        <div className="card p-4 animate-slide-up bg-accent-light border-accent-muted">
          <p className="body-text">{q.explanation}</p>
          <button onClick={next} className="btn btn-primary mt-3">{cur + 1 >= qs.length ? t('quiz.score') : lang === 'ar' ? 'التالي' : 'Next'}</button>
        </div>
      )}
    </div>
  );
}

export default function QuizPage() {
  return <Suspense fallback={<div className="text-center py-20"><p className="caption">Loading...</p></div>}><QuizContent /></Suspense>;
}
