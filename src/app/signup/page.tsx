'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Lang } from '@/data/translations';

export default function SignupPage() {
  const { t, lang, setLang } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedLang, setSelectedLang] = useState<Lang>(lang);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setLang(selectedLang);
    window.location.href = '/';
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-ink mx-auto flex items-center justify-center text-white text-lg font-bold korean-text mb-4">한</div>
          <h1 className="heading-1">{t('auth.signup')}</h1>
          <p className="body-text mt-1">{t('auth.welcome_sub')}</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-ink-secondary block mb-1.5">{t('auth.name')}</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input" placeholder="John / أحمد" />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-secondary block mb-1.5">{t('auth.email')}</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-secondary block mb-1.5">{t('auth.password')}</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" placeholder="••••••••" />
          </div>

          {/* Language preference */}
          <div>
            <label className="text-xs font-medium text-ink-secondary block mb-1.5">
              {lang === 'ar' ? 'لغة الواجهة' : 'Interface language'}
            </label>
            <div className="flex gap-2">
              <button type="button" onClick={() => setSelectedLang('en')}
                className={`flex-1 btn btn-sm ${selectedLang === 'en' ? 'btn-primary' : 'btn-secondary'}`}>
                English
              </button>
              <button type="button" onClick={() => setSelectedLang('ar')}
                className={`flex-1 btn btn-sm ${selectedLang === 'ar' ? 'btn-primary' : 'btn-secondary'}`}>
                العربية
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full btn-lg">{t('auth.signup')}</button>
        </form>

        <p className="text-center caption mt-6">
          {t('auth.have_account')}{' '}
          <Link href="/login" className="text-accent font-medium hover:underline">{t('auth.login')}</Link>
        </p>
      </div>
    </div>
  );
}
