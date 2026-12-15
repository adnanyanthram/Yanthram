import React from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { T } from '../data/i18n';
import { LEGAL_T } from '../data/legalI18n';
import {
  CONTACT,
  getDataDeletionWhatsAppUrl,
  Lang,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';
import { PageRoute } from './Header';

interface LegalPageProps {
  lang: Lang;
  type: 'privacy' | 'terms' | 'data-deletion';
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function LegalPage({ lang, type, onNavigate }: LegalPageProps) {
  const navT = T[lang].nav;
  const doc =
    type === 'privacy'
      ? LEGAL_T[lang].privacy
      : type === 'terms'
      ? LEGAL_T[lang].terms
      : LEGAL_T[lang].dataDeletion;

  return (
    <article className="bg-[#F7F4EE] text-[#121212] pt-28 pb-20 min-h-[82vh]">
      <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6 lang-transition" key={`${type}-${lang}`}>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#B5502D] hover:text-[#121212] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{navT.backHome}</span>
        </a>

        {doc.badge && (
          <p className="text-sm font-bold text-[#B5502D] mb-2">
            {doc.badge}
          </p>
        )}

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#121212] tracking-tight mb-3">
          {doc.title}
        </h1>

        <p className="text-base sm:text-lg text-[#524F4A] leading-relaxed mb-4">
          {doc.subtitle}
        </p>

        <p className="text-xs sm:text-sm text-[#524F4A] pb-6 mb-8 border-b border-black/10">
          {doc.lastUpdatedLabel}: <strong className="text-[#121212]">{doc.lastUpdatedDate}</strong>
        </p>

        {/* Clean Table of Contents */}
        <nav
          aria-label={doc.tocHeading}
          className="rounded-2xl bg-white border border-black/10 p-5 sm:p-6 mb-10"
        >
          <h2 className="text-sm font-bold text-[#121212] mb-3">
            {doc.tocHeading}
          </h2>
          <ul className="space-y-2 text-sm">
            {doc.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-[#1F5E45] hover:text-[#B5502D] font-medium underline-offset-4 hover:underline"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Legal Reading Sections */}
        <div className="space-y-10">
          {doc.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28">
              <h2 className="text-xl sm:text-2xl font-bold text-[#121212] mb-3">
                {section.heading}
              </h2>
              <div className="space-y-3 text-base text-[#2D2B28] leading-relaxed">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.bullets && (
                  <ul className="list-disc pl-5 space-y-2 pt-1">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        {/* Direct WhatsApp + Email Data Deletion Action Box */}
        {type === 'data-deletion' && doc.ctaButton && (
          <div className="mt-12 rounded-2xl bg-[#121212] text-[#F7F4EE] p-6 sm:p-8">
            <h2 className="text-xl font-bold mb-2">{doc.ctaHeading}</h2>
            <p className="text-sm sm:text-base text-[#F7F4EE]/80 mb-6">
              {doc.ctaBody}
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={getDataDeletionWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#F5B800] hover:bg-[#E0A600] text-[#121212] font-bold px-6 py-3.5 rounded-xl min-h-[52px] btn-tactile"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>{doc.ctaButton}</span>
              </a>
              <a
                href={`${CONTACT.mailtoHref}?subject=Data%20Deletion%20Request`}
                className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-[#F5B800] text-[#F7F4EE] font-semibold px-5 py-3.5 rounded-xl min-h-[52px] btn-tactile"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{CONTACT.email}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
