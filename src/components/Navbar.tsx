'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Lang } from '@/data/translations';

const navItems = [
  { href: '/', key: 'nav.dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { href: '/grammar', key: 'nav.grammar', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
  { href: '/vocabulary', key: 'nav.vocabulary', icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z' },
  { href: '/memorize', key: 'nav.memorize', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
  { href: '/practice', key: 'nav.practice', icon: 'M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z' },
  { href: '/quiz', key: 'nav.quiz', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
  { href: '/review', key: 'nav.review', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
  { href: '/progress', key: 'nav.progress', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
];

function NavIcon({ d }: { d: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href);

  if (pathname === '/login' || pathname === '/signup') return null;

  return (
    <>
      {/* Desktop top nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 no-underline shrink-0">
              <div className="w-8 h-8 rounded-lg bg-ink flex items-center justify-center text-white text-xs font-bold korean-text">
                한
              </div>
              <span className="text-sm font-semibold text-ink hidden sm:block">Smart Korean</span>
            </Link>

            {/* Center nav — desktop */}
            <div className="hidden md:flex items-center gap-0.5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors no-underline ${
                    isActive(item.href)
                      ? 'bg-accent-light text-accent'
                      : 'text-ink-secondary hover:text-ink hover:bg-surface-hover'
                  }`}
                >
                  <NavIcon d={item.icon} />
                  <span className="hidden lg:inline">{t(item.key)}</span>
                </Link>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Language toggle */}
              <button
                onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                className="btn-ghost btn-sm text-xs font-semibold"
                id="lang-toggle"
              >
                {lang === 'en' ? 'عربي' : 'EN'}
              </button>

              {/* Pricing */}
              <Link href="/pricing" className="hidden sm:flex btn btn-sm btn-secondary">
                {t('nav.pricing')}
              </Link>

              {/* Profile */}
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="w-8 h-8 rounded-full bg-surface-hover border border-border flex items-center justify-center text-ink-secondary text-xs font-semibold hover:border-border-strong transition"
                  id="profile-btn"
                >
                  U
                </button>
                {profileOpen && (
                  <div className="absolute right-0 top-10 w-44 bg-white border border-border rounded-xl shadow-lg py-1 animate-slide-down z-50">
                    <Link href="/profile" className="block px-4 py-2 text-sm text-ink-secondary hover:bg-surface-hover no-underline" onClick={() => setProfileOpen(false)}>
                      {t('nav.profile')}
                    </Link>
                    <Link href="/pricing" className="block px-4 py-2 text-sm text-ink-secondary hover:bg-surface-hover no-underline" onClick={() => setProfileOpen(false)}>
                      {t('nav.pricing')}
                    </Link>
                    <div className="divider my-1" />
                    <Link href="/login" className="block px-4 py-2 text-sm text-error hover:bg-surface-hover no-underline" onClick={() => setProfileOpen(false)}>
                      {t('auth.logout')}
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-1.5 text-ink-secondary hover:text-ink"
                id="mobile-menu-btn"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  {mobileOpen
                    ? <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                    : <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-white animate-slide-down">
            <div className="px-3 py-2 space-y-0.5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium no-underline ${
                    isActive(item.href)
                      ? 'bg-accent-light text-accent'
                      : 'text-ink-secondary hover:bg-surface-hover'
                  }`}
                >
                  <NavIcon d={item.icon} />
                  {t(item.key)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Click-away for profile/mobile */}
      {(profileOpen || mobileOpen) && (
        <div className="fixed inset-0 z-40" onClick={() => { setProfileOpen(false); setMobileOpen(false); }} />
      )}
    </>
  );
}
