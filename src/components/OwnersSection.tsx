import React, { useEffect, useRef, useState } from 'react';
import { CalendarCheck, MapPin, SlidersHorizontal, BadgeCheck, ShieldCheck, FileText } from 'lucide-react';
import { SCENE_ASSETS } from '../data/assets';
import { T } from '../data/i18n';
import { getOwnerWhatsAppUrl, Lang } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

interface OwnersSectionProps {
  lang: Lang;
}

const BENEFIT_ICONS = [
  CalendarCheck,
  MapPin,
  SlidersHorizontal,
  BadgeCheck,
  ShieldCheck,
  FileText,
];

export function OwnersSection({ lang }: OwnersSectionProps) {
  const t = T[lang];
  const sectionRef = useRef<HTMLElement>(null);
  const [sunriseOpacity, setSunriseOpacity] = useState(0.15);

  // Smooth night -> golden sunrise crossfade driven by scroll progress
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setSunriseOpacity(0.5);
      return;
    }

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.85 - rect.top) / (rect.height * 0.75);
      const clamped = Math.max(0, Math.min(1, raw));
      setSunriseOpacity(clamped);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="owners"
      aria-labelledby="owners-heading"
      className="relative yanthram-section bg-[#121212] text-[#F7F4EE] overflow-hidden"
    >
      {/* Night-to-Sunrise Crossfade Photorealistic Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={SCENE_ASSETS.ownerNight}
          alt={t.owners.nightAlt}
          width={1920}
          height={1080}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <img
          src={SCENE_ASSETS.ownerSunrise}
          alt={t.owners.dayAlt}
          width={1920}
          height={1080}
          loading="lazy"
          referrerPolicy="no-referrer"
          style={{ opacity: sunriseOpacity }}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-150 will-change-[opacity]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/92 via-[#121212]/78 to-[#121212]/94" />
      </div>

      <div className="yanthram-container relative z-10">
        {/* Top editorial band with Idle days -> paid days transition line */}
        <div className="max-w-3xl mb-12">
          <p className="text-sm font-bold text-[#F5B800] mb-3">
            {t.owners.eyebrow}
          </p>

          <p className="text-lg sm:text-xl font-bold text-[#F5B800] mb-3 tracking-tight">
            {t.owners.transitionLabel}
          </p>

          <h2
            id="owners-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F7F4EE] tracking-tight mb-4"
          >
            {t.owners.title}
          </h2>

          <p className="text-base sm:text-lg text-[#F7F4EE]/82 leading-relaxed">
            {t.owners.subtitle}
          </p>
        </div>

        {/* 6 Clear Owner Benefits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {t.owners.benefits.map((benefit, idx) => {
            const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
            return (
              <div
                key={benefit.title}
                className="yanthram-card bg-[#161616]/82 backdrop-blur-md border border-white/12 p-6"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F5B800]/15 border border-[#F5B800]/35 text-[#F5B800] inline-flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#F7F4EE] mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-[#F7F4EE]/76 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Prominent Register My Machine CTA */}
        <div>
          <a
            href={getOwnerWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#F5B800] hover:bg-[#E0A600] text-[#121212] font-bold text-base sm:text-lg px-8 py-4 rounded-xl min-h-[56px] shadow-2xl btn-tactile"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>{t.owners.cta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
