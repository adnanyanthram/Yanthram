import React, { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { T } from '../data/i18n';
import { CONTACT, getCustomerWhatsAppUrl, Lang } from '../utils/whatsapp';
import { WhatsAppIcon, YanthramLogo } from './Icons';

export type PageRoute = 'home' | 'machines' | 'privacy' | 'terms' | 'data-deletion';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  page: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
}

const LANG_OPTIONS: Array<{ code: Lang; label: string }> = [
  { code: 'ml', label: 'മലയാളം' },
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
];

export function Header({ lang, onChangeLang, page, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = T[lang];

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems: Array<{ label: string; hash?: string; route?: PageRoute }> = [
    { label: t.nav.machines, route: 'machines' },
    { label: t.nav.howItWorks, hash: '#how-it-works' },
    { label: t.nav.owners, hash: '#owners' },
    { label: t.nav.kerala, hash: '#kerala-districts' },
    { label: t.nav.faq, hash: '#faq' },
  ];

  const handleNavClick = (item: { hash?: string; route?: PageRoute }) => {
    setMenuOpen(false);
    if (item.route) {
      onNavigate(item.route);
      return;
    }
    if (!item.hash) return;
    if (page !== 'home') {
      onNavigate('home', item.hash);
      return;
    }
    const target = document.querySelector(item.hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || page !== 'home'
          ? 'bg-[#121212]/95 backdrop-blur-md border-b border-white/10 py-2.5 shadow-lg'
          : 'bg-gradient-to-b from-black/75 via-black/40 to-transparent py-4'
      }`}
    >
      {/* Thin machine-yellow scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#F5B800] z-50 pointer-events-none transition-[width] duration-75"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      <div className="yanthram-container flex items-center justify-between gap-4">
        {/* Zone 1: Brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onNavigate('home');
          }}
          className="shrink-0 focus-visible:outline-[#F5B800]"
          aria-label="Yanthram (യന്ത്രം)"
        >
          <YanthramLogo dark />
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const href = item.route
              ? `/${item.route}.html?lang=${lang}`
              : page === 'home'
              ? item.hash!
              : `/${item.hash!}`;
            const isActive = item.route && page === item.route;
            return (
              <a
                key={item.label}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F5B800]'
                    : 'text-[#F7F4EE]/85 hover:text-[#F5B800]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Primary WhatsApp CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Always-visible 3-language switcher */}
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg bg-white/10 p-0.5 border border-white/15"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  lang={opt.code}
                  aria-pressed={active}
                  onClick={() => onChangeLang(opt.code)}
                  className={`px-2 sm:px-2.5 py-1.5 text-xs sm:text-[13px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[34px] ${
                    active
                      ? 'bg-[#F5B800] text-[#121212]'
                      : 'text-[#F7F4EE]/85 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Desktop Primary WhatsApp CTA */}
          <a
            href={getCustomerWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-[#F5B800] hover:bg-[#E0A600] text-[#121212] font-bold text-sm px-4 py-2.5 rounded-xl min-h-[44px] whitespace-nowrap shrink-0 btn-tactile"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>{t.nav.bookCta}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 border border-white/15 text-[#F7F4EE] hover:bg-white/20 cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile"
          className="lg:hidden bg-[#121212] border-t border-white/10 px-4 pt-4 pb-6 shadow-2xl"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const href = item.route
                ? `/${item.route}.html?lang=${lang}`
                : page === 'home'
                ? item.hash!
                : `/${item.hash!}`;
              return (
                <a
                  key={item.label}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                  className="py-3 px-3 rounded-xl text-base font-medium text-[#F7F4EE] hover:bg-white/10 hover:text-[#F5B800] transition-colors"
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <a
              href={getCustomerWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#F5B800] text-[#121212] font-bold text-sm px-4 py-3 rounded-xl min-h-[48px] btn-tactile"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>{t.nav.bookCta}</span>
            </a>
            <a
              href={CONTACT.telHref}
              className="w-full inline-flex items-center justify-center gap-2 border border-white/25 text-[#F7F4EE] font-semibold text-sm px-4 py-3 rounded-xl min-h-[48px]"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
