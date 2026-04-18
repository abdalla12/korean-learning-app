'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function LoginPage() {
  const { t, lang } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => { e.preventDefault(); window.location.href = '/'; };
  const handleGuest = () => { window.location.href = '/'; };

  return (
    <div className="min-h-[85vh] flex items-center justify-center">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-ink mx-auto flex items-center justify-center text-white text-lg font-bold korean-text mb-4">
            한
          </div>
          <h1 className="heading-1">{t('auth.welcome')}</h1>
          <p className="body-text mt-1">{t('auth.welcome_sub')}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-ink-secondary block mb-1.5">{t('auth.email')}</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-secondary block mb-1.5">{t('auth.password')}</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" placeholder="••••••••" />
          </div>
          <button type="submit" className="btn btn-primary w-full btn-lg">{t('auth.login')}</button>
        </form>

        <button onClick={handleGuest} className="btn btn-secondary w-full mt-3">{t('auth.guest')}</button>

        <p className="text-center caption mt-6">
          {t('auth.no_account')}{' '}
          <Link href="/signup" className="text-accent font-medium hover:underline">{t('auth.signup')}</Link>
        </p>
      </div>
    </div>
  );
}
