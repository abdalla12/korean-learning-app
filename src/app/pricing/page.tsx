'use client';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

const plans = [
  {
    id: 'free', price: 0,
    features: {
      en: ['5 grammar lessons', '20 vocabulary words', 'Basic quizzes', 'Pronunciation audio'],
      ar: ['5 دروس قواعد', '20 كلمة مفردات', 'اختبارات أساسية', 'صوت النطق'],
    },
    limits: { en: ['Limited content', 'No sentence practice', 'No AI explanations'], ar: ['محتوى محدود', 'بدون تمرين الجمل', 'بدون شرح AI'] },
  },
  {
    id: 'pro', price: 9.99,
    features: {
      en: ['All 20 grammar lessons', '100 vocabulary words', 'Unlimited quizzes', 'Sentence practice', 'AI grammar explanations', 'Word memorization system', 'Progress tracking'],
      ar: ['جميع دروس القواعد (20)', '100 كلمة مفردات', 'اختبارات غير محدودة', 'تمرين الجمل', 'شرح القواعد بالذكاء الاصطناعي', 'نظام حفظ الكلمات', 'تتبع التقدم'],
    },
    limits: { en: [], ar: [] },
  },
  {
    id: 'premium', price: 19.99,
    features: {
      en: ['Everything in Pro', 'Personalized study plan', 'Advanced analytics', 'Priority support', 'Offline access', 'Custom flashcard decks', 'Certificate of completion'],
      ar: ['كل ما في برو', 'خطة دراسة مخصصة', 'تحليلات متقدمة', 'دعم أولوية', 'وصول بدون إنترنت', 'مجموعات بطاقات مخصصة', 'شهادة إتمام'],
    },
    limits: { en: [], ar: [] },
  },
];

export default function PricingPage() {
  const { t, lang } = useLanguage();
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in">
      <div className="text-center">
        <h1 className="heading-1">{t('pricing.title')}</h1>
        <p className="body-text mt-2">{t('pricing.subtitle')}</p>
      </div>

      {/* Billing toggle */}
      <div className="flex justify-center">
        <div className="flex items-center gap-1 p-1 bg-surface-hover rounded-lg">
          <button onClick={() => setBilling('monthly')}
            className={`btn btn-sm font-medium ${billing === 'monthly' ? 'bg-white shadow-sm text-ink' : 'btn-ghost'}`}>
            {lang === 'ar' ? 'شهري' : 'Monthly'}
          </button>
          <button onClick={() => setBilling('yearly')}
            className={`btn btn-sm font-medium ${billing === 'yearly' ? 'bg-white shadow-sm text-ink' : 'btn-ghost'}`}>
            {lang === 'ar' ? 'سنوي' : 'Yearly'}
            <span className="badge bg-success-light text-success ml-1">-20%</span>
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((plan) => {
          const popular = plan.id === 'pro';
          const price = billing === 'yearly' ? Math.round(plan.price * 0.8 * 100) / 100 : plan.price;
          const name = t(`pricing.${plan.id}`);

          return (
            <div key={plan.id} className={`card p-6 relative ${popular ? 'border-accent border-2' : ''}`}>
              {popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="badge badge-pro px-3 py-1">{t('pricing.popular')}</span>
                </div>
              )}

              <div className="text-center mb-5">
                <h3 className="heading-2">{name}</h3>
                <div className="mt-3">
                  {plan.price === 0 ? (
                    <span className="text-3xl font-bold text-ink">{t('pricing.free')}</span>
                  ) : (
                    <div>
                      <span className="text-3xl font-bold text-ink">${price}</span>
                      <span className="body-text">{t('pricing.month')}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="divider mb-5" />

              <ul className="space-y-2.5 mb-6">
                {plan.features[lang].map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-ink-secondary">
                    <svg className="w-4 h-4 text-success shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" d="M5 13l4 4L19 7"/></svg>
                    {f}
                  </li>
                ))}
                {plan.limits[lang].map((l, i) => (
                  <li key={`l${i}`} className="flex items-start gap-2 text-sm text-ink-muted">
                    <svg className="w-4 h-4 text-ink-faint shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12"/></svg>
                    {l}
                  </li>
                ))}
              </ul>

              <button className={`btn w-full ${popular ? 'btn-primary btn-lg' : plan.price === 0 ? 'btn-secondary' : 'btn-secondary btn-lg'}`}>
                {plan.price === 0 ? t('pricing.current') : t('pricing.upgrade')}
              </button>
            </div>
          );
        })}
      </div>

      {/* FAQ */}
      <div className="card p-6 mt-8">
        <h2 className="heading-2 mb-4">{lang === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'}</h2>
        <div className="space-y-4">
          {[
            { q: lang === 'ar' ? 'هل يمكنني إلغاء الاشتراك في أي وقت؟' : 'Can I cancel anytime?', a: lang === 'ar' ? 'نعم، يمكنك إلغاء اشتراكك في أي وقت. ستحتفظ بالوصول حتى نهاية فترة الفوترة.' : 'Yes, you can cancel your subscription anytime. You keep access until the end of your billing period.' },
            { q: lang === 'ar' ? 'ما هي طرق الدفع المقبولة؟' : 'What payment methods do you accept?', a: lang === 'ar' ? 'نقبل بطاقات الائتمان، PayPal، وApple Pay.' : 'We accept credit cards, PayPal, and Apple Pay.' },
            { q: lang === 'ar' ? 'هل هناك ضمان استرداد الأموال؟' : 'Is there a money-back guarantee?', a: lang === 'ar' ? 'نعم، ضمان استرداد كامل خلال 7 أيام.' : 'Yes, full refund within 7 days, no questions asked.' },
          ].map((faq, i) => (
            <div key={i}>
              <p className="text-sm font-medium text-ink">{faq.q}</p>
              <p className="body-text mt-1">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
