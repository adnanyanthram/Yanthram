import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { ChevronDown, Phone } from 'lucide-react';
import { SCENE_ASSETS } from '../data/assets';
import { T } from '../data/i18n';
import {
  CONTACT,
  getCustomerWhatsAppUrl,
  getOwnerWhatsAppUrl,
  Lang,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

interface FaqAndFinalCtaProps {
  lang: Lang;
}

export function FaqAndFinalCta({ lang }: FaqAndFinalCtaProps) {
  const t = T[lang];
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [customerQr, setCustomerQr] = useState<string>('');
  const [ownerQr, setOwnerQr] = useState<string>('');

  // Generate real scannable QR codes in JS for both localized WhatsApp URLs
  useEffect(() => {
    let active = true;
    const customerUrl = getCustomerWhatsAppUrl(lang);
    const ownerUrl = getOwnerWhatsAppUrl(lang);

    Promise.all([
      QRCode.toDataURL(customerUrl, {
        width: 180,
        margin: 1,
        color: { dark: '#121212', light: '#FFFFFF' },
      }),
      QRCode.toDataURL(ownerUrl, {
        width: 180,
        margin: 1,
        color: { dark: '#121212', light: '#FFFFFF' },
      }),
    ])
      .then(([cImg, oImg]) => {
        if (active) {
          setCustomerQr(cImg);
          setOwnerQr(oImg);
        }
      })
      .catch(() => {
        // Non-fatal: buttons still work directly
      });

    return () => {
      active = false;
    };
  }, [lang]);

  return (
    <>
      {/* SECTION 8: FAQ Accordion */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="yanthram-section bg-[#F7F4EE] text-[#121212]"
      >
        <div className="yanthram-container">
          <div className="max-w-2xl mb-10 lg:mb-12">
            <p className="text-sm font-bold text-[#B5502D] mb-2">
              {t.faq.eyebrow}
            </p>
            <h2
              id="faq-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#121212] tracking-tight mb-3"
            >
              {t.faq.title}
            </h2>
            <p className="text-base text-[#524F4A]">{t.faq.subtitle}</p>
          </div>

          <div className="max-w-3xl divide-y divide-black/10 rounded-2xl bg-white border border-black/10 shadow-sm overflow-hidden">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;
              return (
                <div key={item.q}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-4 sm:py-5 min-h-[60px] hover:bg-[#F7F4EE]/70 transition-colors cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-bold text-[#121212]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#B5502D] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    hidden={!isOpen}
                    className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-[#524F4A] leading-relaxed"
                  >
                    {item.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9: Final Panoramic CTA Band with Both WhatsApp Buttons, Call Button & QR Codes */}
      <section
        id="final-cta"
        aria-labelledby="final-cta-heading"
        className="relative yanthram-section bg-[#121212] text-[#F7F4EE] overflow-hidden"
      >
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={SCENE_ASSETS.ctaFleet}
            alt={t.finalCta.imageAlt}
            width={1920}
            height={1080}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121212]/94 via-[#121212]/84 to-[#121212]/78" />
        </div>

        <div className="yanthram-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Headline + 3 Big Action Buttons */}
            <div className="lg:col-span-7">
              <h2
                id="final-cta-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F7F4EE] tracking-tight mb-4"
              >
                {t.finalCta.title}
              </h2>
              <p className="text-base sm:text-lg text-[#F7F4EE]/82 mb-8 max-w-xl">
                {t.finalCta.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <a
                  href={getCustomerWhatsAppUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#F5B800] hover:bg-[#E0A600] text-[#121212] font-bold text-base px-6 py-4 rounded-xl min-h-[54px] btn-tactile"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>{t.finalCta.needMachineCta}</span>
                </a>

                <a
                  href={getOwnerWhatsAppUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#121212]/75 hover:bg-[#121212] text-[#F7F4EE] border-2 border-[#F5B800] font-bold text-base px-6 py-4 rounded-xl min-h-[54px] btn-tactile"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0 text-[#F5B800]" />
                  <span>{t.finalCta.ownMachineCta}</span>
                </a>

                <a
                  href={CONTACT.telHref}
                  className="inline-flex items-center justify-center gap-2 text-[#F7F4EE] hover:text-[#F5B800] border border-white/30 bg-white/5 font-semibold text-base px-5 py-4 rounded-xl min-h-[54px] btn-tactile"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span className="tabular-nums">{t.finalCta.callCta}</span>
                </a>
              </div>
            </div>

            {/* Right: Two Live-Generated WhatsApp QR Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#181818]/90 backdrop-blur-md border border-white/15 p-5 text-center flex flex-col items-center">
                <div className="bg-white p-2.5 rounded-xl mb-3 shadow-md">
                  {customerQr ? (
                    <img
                      src={customerQr}
                      alt={t.finalCta.qrCustomerLabel}
                      width={148}
                      height={148}
                      className="w-[148px] h-[148px] block"
                    />
                  ) : (
                    <div className="w-[148px] h-[148px] bg-[#F7F4EE] rounded-lg" />
                  )}
                </div>
                <p className="text-sm font-bold text-[#F5B800]">
                  {t.finalCta.qrCustomerLabel}
                </p>
                <p className="text-xs text-[#F7F4EE]/65 mt-1">
                  {t.finalCta.qrHint}
                </p>
              </div>

              <div className="rounded-2xl bg-[#181818]/90 backdrop-blur-md border border-white/15 p-5 text-center flex flex-col items-center">
                <div className="bg-white p-2.5 rounded-xl mb-3 shadow-md">
                  {ownerQr ? (
                    <img
                      src={ownerQr}
                      alt={t.finalCta.qrOwnerLabel}
                      width={148}
                      height={148}
                      className="w-[148px] h-[148px] block"
                    />
                  ) : (
                    <div className="w-[148px] h-[148px] bg-[#F7F4EE] rounded-lg" />
                  )}
                </div>
                <p className="text-sm font-bold text-[#F7F4EE]">
                  {t.finalCta.qrOwnerLabel}
                </p>
                <p className="text-xs text-[#F7F4EE]/65 mt-1">
                  {t.finalCta.qrHint}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
