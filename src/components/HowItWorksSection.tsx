import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, MapPin, CheckCheck } from 'lucide-react';
import { SCENE_ASSETS } from '../data/assets';
import { T } from '../data/i18n';
import { getCustomerWhatsAppUrl, Lang } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

interface HowItWorksSectionProps {
  lang: Lang;
}

export function HowItWorksSection({ lang }: HowItWorksSectionProps) {
  const t = T[lang];
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Sync active phone preview step naturally as the user scrolls past each step
  useEffect(() => {
    const elements = stepRefs.current.filter(Boolean) as HTMLButtonElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-idx'));
            if (!Number.isNaN(idx)) {
              setActiveStep(idx);
            }
          }
        }
      },
      { rootMargin: '-32% 0px -42% 0px', threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="relative yanthram-section bg-white border-t border-black/8 text-[#121212] overflow-x-clip"
    >
      <div className="yanthram-container">
        <div className="max-w-2xl mb-10 lg:mb-14">
          <p className="text-sm font-bold text-[#B5502D] mb-2">
            {t.howItWorks.eyebrow}
          </p>
          <h2
            id="how-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#121212] tracking-tight mb-3"
          >
            {t.howItWorks.title}
          </h2>
          <p className="text-base text-[#524F4A]">{t.howItWorks.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 4 Interactive Steps */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {t.howItWorks.steps.map((step, index) => {
              const isActive = activeStep === index;
              return (
                <button
                  key={step.number}
                  ref={(el) => {
                    stepRefs.current[index] = el;
                  }}
                  data-step-idx={index}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#121212] text-[#F7F4EE] border-[#121212] shadow-lg'
                      : 'bg-white text-[#121212] border-black/10 hover:border-[#F5B800]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-display font-extrabold text-lg tabular-nums shrink-0 w-9 h-9 rounded-xl inline-flex items-center justify-center ${
                        isActive
                          ? 'bg-[#F5B800] text-[#121212]'
                          : 'bg-[#F7F4EE] text-[#B5502D]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold leading-snug">
                        {step.title}
                      </h3>
                      <p
                        className={`text-sm mt-1.5 leading-relaxed ${
                          isActive ? 'text-[#F7F4EE]/80' : 'text-[#524F4A]'
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}

            <div className="pt-2">
              <a
                href={getCustomerWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#F5B800] hover:bg-[#E0A600] text-[#121212] font-bold text-base px-6 py-3.5 rounded-xl min-h-[52px] btn-tactile"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>{t.hero.needMachineCta}</span>
              </a>
            </div>
          </div>

          {/* Right: Pinned Kerala Construction Site Backdrop + Interactive WhatsApp Phone Demo */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-black/10 min-h-[520px] sm:min-h-[560px] flex items-center justify-center p-4 sm:p-8 bg-[#121212]">
              {/* Photorealistic Kerala House Construction Site Photo */}
              <img
                src={SCENE_ASSETS.howSite}
                alt={t.howItWorks.imageAlt}
                width={1280}
                height={720}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-tr from-[#121212]/90 via-[#121212]/65 to-[#121212]/45"
                aria-hidden="true"
              />

              {/* Realistic Phone Mockup showing live trilingual WhatsApp flow */}
              <div className="relative z-10 w-full max-w-[360px] rounded-[28px] bg-[#0B141A] border-[6px] border-[#262626] shadow-2xl overflow-hidden text-[#E9EDEF]">
                {/* WhatsApp Chat Top Bar */}
                <div className="bg-[#1F2C34] px-4 py-3 flex items-center gap-3 border-b border-white/10">
                  <div className="w-9 h-9 rounded-full bg-[#F5B800] text-[#121212] font-extrabold text-sm flex items-center justify-center shrink-0">
                    Y
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white truncate">
                      {t.howItWorks.phone.headerName}
                    </div>
                    <div className="text-[11px] text-[#F5B800] truncate">
                      {t.howItWorks.phone.headerStatus}
                    </div>
                  </div>
                </div>

                {/* Chat Body */}
                <div className="p-3.5 space-y-2.5 min-h-[360px] max-h-[410px] overflow-y-auto bg-[#0B141A]">
                  {/* Step 1 messages (always shown from step 0 onward) */}
                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#005C4B] px-3.5 py-2 text-xs sm:text-[13px] text-white shadow">
                    <p>{t.howItWorks.phone.step1User}</p>
                    <span className="flex justify-end items-center gap-1 text-[10px] text-white/70 mt-1">
                      08:12 <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" />
                    </span>
                  </div>

                  <div className="mr-auto max-w-[88%] rounded-2xl rounded-tl-sm bg-[#202C33] px-3.5 py-2 text-xs sm:text-[13px] text-[#E9EDEF] shadow">
                    <p>{t.howItWorks.phone.step1Bot}</p>
                  </div>

                  {/* Step 2: Location Pin drop */}
                  {activeStep >= 1 && (
                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#005C4B] p-2.5 text-white shadow lang-transition">
                      <div className="rounded-xl bg-[#1F5E45] p-3 flex items-center gap-2.5 mb-1.5 relative overflow-hidden">
                        <div className="w-9 h-9 rounded-full bg-[#F5B800] text-[#121212] flex items-center justify-center shrink-0">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">
                            {t.howItWorks.phone.step2PinTitle}
                          </div>
                          <div className="text-[11px] text-white/80 truncate">
                            {t.howItWorks.phone.step2PinSub}
                          </div>
                        </div>
                      </div>
                      <span className="flex justify-end items-center gap-1 text-[10px] text-white/70">
                        08:13 <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" />
                      </span>
                    </div>
                  )}

                  {activeStep === 1 && (
                    <div className="mr-auto max-w-[88%] rounded-2xl rounded-tl-sm bg-[#202C33] px-3.5 py-2 text-xs sm:text-[13px] text-[#E9EDEF] shadow lang-transition">
                      <p>{t.howItWorks.phone.step2Bot}</p>
                    </div>
                  )}

                  {/* Step 3: 3 Competing Offer Cards */}
                  {activeStep >= 2 && (
                    <div className="mr-auto w-[94%] rounded-2xl rounded-tl-sm bg-[#202C33] p-3 text-xs text-[#E9EDEF] shadow space-y-2 lang-transition">
                      <div className="font-bold text-[#F5B800]">
                        {t.howItWorks.phone.step3Header}
                      </div>
                      {t.howItWorks.phone.step3Offers.map((offer, i) => (
                        <div
                          key={offer.machine}
                          className={`rounded-xl p-2.5 border ${
                            i === 0 && activeStep === 3
                              ? 'bg-[#1F5E45]/45 border-[#F5B800]'
                              : 'bg-[#111B21] border-white/10'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-white">{offer.machine}</span>
                            <span className="text-[11px] text-[#F5B800] shrink-0">
                              {offer.distance}
                            </span>
                          </div>
                          <div className="text-[11px] text-white/75 mt-0.5">{offer.rate}</div>
                          <div className="text-[11px] text-[#9EE3C4] mt-0.5">{offer.note}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Step 4: Confirmed + Logsheet Bill */}
                  {activeStep >= 3 && (
                    <div className="mr-auto w-[92%] rounded-2xl rounded-tl-sm bg-[#1F5E45] border border-[#F5B800]/60 p-3 text-xs text-white shadow lang-transition">
                      <div className="flex items-center gap-2 font-bold text-[#F5B800] mb-1">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>{t.howItWorks.phone.step4ConfirmedTitle}</span>
                      </div>
                      <p className="text-white/90 leading-relaxed">
                        {t.howItWorks.phone.step4ConfirmedBody}
                      </p>
                      <p className="text-[11px] text-[#F7F4EE]/80 mt-2 pt-2 border-t border-white/15">
                        {t.howItWorks.phone.step4BillNote}
                      </p>
                    </div>
                  )}
                </div>

                {/* Mock Input Bar */}
                <div className="bg-[#1F2C34] px-3 py-2.5 flex items-center gap-2 border-t border-white/10">
                  <div className="flex-1 rounded-full bg-[#2A3942] px-3.5 py-2 text-xs text-white/50 truncate">
                    {t.howItWorks.phone.inputPlaceholder}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#F5B800] text-[#121212] flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
