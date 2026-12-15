import React from 'react';
import {
  ShieldCheck,
  Scale,
  IndianRupee,
  ClipboardCheck,
  Award,
  Languages,
} from 'lucide-react';
import { T } from '../data/i18n';
import { Lang } from '../utils/whatsapp';

interface WhyYanthramSectionProps {
  lang: Lang;
}

const PILLAR_ICONS = [
  ShieldCheck,
  Scale,
  IndianRupee,
  ClipboardCheck,
  Award,
  Languages,
];

export function WhyYanthramSection({ lang }: WhyYanthramSectionProps) {
  const t = T[lang];

  return (
    <section
      id="why-yanthram"
      aria-labelledby="why-heading"
      className="yanthram-section bg-[#F7F4EE] text-[#121212]"
    >
      <div className="yanthram-container">
        <div className="max-w-2xl mb-10 lg:mb-14">
          <p className="text-sm font-bold text-[#1F5E45] mb-2">
            {t.why.eyebrow}
          </p>
          <h2
            id="why-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#121212] tracking-tight mb-3"
          >
            {t.why.title}
          </h2>
          <p className="text-base text-[#524F4A]">{t.why.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.why.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={pillar.title}
                className="yanthram-card bg-white border border-black/8 p-6 flex flex-col gap-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1F5E45]/10 text-[#1F5E45] inline-flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#121212]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#524F4A] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
