import React, { useEffect, useRef } from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { SCENE_ASSETS } from '../data/assets';
import { T } from '../data/i18n';
import {
  CONTACT,
  getCustomerWhatsAppUrl,
  getOwnerWhatsAppUrl,
  Lang,
} from '../utils/whatsapp';
import { WhatsAppIcon, YanthramLogo } from './Icons';

interface HeroSectionProps {
  lang: Lang;
  showFirstVisitPicker: boolean;
  onSelectInitialLang: (lang: Lang) => void;
}

export function HeroSection({
  lang,
  showFirstVisitPicker,
  onSelectInitialLang,
}: HeroSectionProps) {
  const t = T[lang];
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Subtle warm laterite dust-particle canvas (pauses off-screen, respects reduced motion & saveData)
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = heroRef.current;
    if (!canvas || !section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slowNet = Boolean(conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g');
    if (prefersReduced || slowNet) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let visible = true;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      canvas.width = Math.min(rect.width, 1600);
      canvas.height = Math.min(rect.height, 1000);
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.7,
      vx: Math.random() * 0.32 + 0.08,
      vy: -(Math.random() * 0.24 + 0.04),
      alpha: Math.random() * 0.35 + 0.08,
    }));

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    const tick = () => {
      if (visible) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 198, 92, ${p.alpha})`;
          ctx.fill();
        }
      }
      animId = window.requestAnimationFrame(tick);
    };
    animId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, []);

  // Subtle parallax scroll on background image (compositor transform only)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      if (!bgRef.current) return;
      const y = Math.min(window.scrollY, 900);
      bgRef.current.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[92vh] lg:min-h-[96vh] flex items-end lg:items-center overflow-hidden bg-[#121212] text-[#F7F4EE] pt-24 pb-14 lg:pt-28 lg:pb-20"
    >
      {/* Photorealistic Kerala JCB Hero Backdrop with slow camera push-in */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <img
          src={SCENE_ASSETS.heroPoster}
          alt={t.hero.imageAlt}
          width={1920}
          height={1080}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center hero-bg-zoom"
        />
      </div>

      {/* Measured WCAG AA dark contrast scrims */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#121212]/92 via-[#121212]/70 to-[#121212]/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-[#121212]/55"
        aria-hidden="true"
      />

      {/* Warm golden-hour dust particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div className="yanthram-container relative z-10">
        <div className="max-w-3xl lang-transition" key={`hero-${lang}`}>
          <p className="text-sm sm:text-base font-medium text-[#F5B800] tracking-wide mb-4">
            {t.hero.coverageNote}
          </p>

          <h1
            id="hero-heading"
            className="text-[clamp(2rem,4.6vw,3.75rem)] font-extrabold text-[#F7F4EE] tracking-tight mb-5"
          >
            {t.hero.headline}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-[#F7F4EE]/88 max-w-2xl mb-8 leading-relaxed">
            {t.hero.subline}
          </p>

          {/* Two primary WhatsApp CTAs (Customer + Owner) + Call button */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
            <a
              href={getCustomerWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#F5B800] hover:bg-[#E0A600] text-[#121212] font-bold text-base px-6 py-3.5 rounded-xl min-h-[54px] shadow-xl btn-tactile"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>{t.hero.needMachineCta}</span>
            </a>

            <a
              href={getOwnerWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#121212]/70 hover:bg-[#121212] text-[#F7F4EE] border-2 border-[#F5B800]/80 hover:border-[#F5B800] font-bold text-base px-6 py-3.5 rounded-xl min-h-[54px] backdrop-blur-sm btn-tactile"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0 text-[#F5B800]" />
              <span>{t.hero.ownMachineCta}</span>
            </a>

            <a
              href={CONTACT.telHref}
              className="inline-flex items-center justify-center gap-2 text-[#F7F4EE] hover:text-[#F5B800] border border-white/30 hover:border-[#F5B800]/60 bg-white/5 font-semibold text-sm sm:text-base px-5 py-3.5 rounded-xl min-h-[54px] backdrop-blur-sm btn-tactile"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">{t.hero.callCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* First-visit full-screen language picker over the hero */}
      {showFirstVisitPicker && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="first-visit-lang-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#121212]/88 backdrop-blur-md"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#1A1A1A] border border-white/15 p-6 sm:p-8 shadow-2xl text-center">
            <div className="flex justify-center mb-5">
              <YanthramLogo dark />
            </div>

            <h2
              id="first-visit-lang-title"
              className="text-xl sm:text-2xl font-bold text-[#F7F4EE] mb-2"
            >
              നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കൂ · Choose Language
            </h2>
            <p className="text-sm text-[#F7F4EE]/70 mb-6">
              കേരളത്തിലെ 14 ജില്ലകളിലും കൺസ്ട്രക്ഷൻ മെഷീൻ ബുക്കിംഗ്
            </p>

            <div className="grid grid-cols-1 gap-3">
              {[
                {
                  code: 'ml' as Lang,
                  native: 'മലയാളം',
                  hint: 'ഏത് മെഷീനും വാട്സാപ്പിൽ ബുക്ക് ചെയ്യൂ',
                },
                {
                  code: 'en' as Lang,
                  native: 'English',
                  hint: 'Book any construction machine in Kerala on WhatsApp',
                },
                {
                  code: 'hi' as Lang,
                  native: 'हिंदी',
                  hint: 'केरल में कोई भी मशीन व्हाट्सएप पर बुक करें',
                },
              ].map((item) => (
                <button
                  key={item.code}
                  type="button"
                  lang={item.code}
                  onClick={() => onSelectInitialLang(item.code)}
                  className="group w-full flex items-center justify-between gap-4 text-left px-5 py-4 rounded-xl bg-[#242424] hover:bg-[#F5B800] border border-white/10 hover:border-[#F5B800] text-[#F7F4EE] hover:text-[#121212] transition-colors min-h-[64px] cursor-pointer btn-tactile"
                >
                  <div>
                    <div className="text-lg font-bold leading-snug">{item.native}</div>
                    <div className="text-xs sm:text-sm opacity-75 group-hover:opacity-90 mt-0.5">
                      {item.hint}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 shrink-0 opacity-75 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
