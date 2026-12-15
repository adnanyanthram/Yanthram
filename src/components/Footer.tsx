import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { T } from '../data/i18n';
import { CONTACT, getCustomerWhatsAppUrl, Lang } from '../utils/whatsapp';
import { WhatsAppIcon, YanthramLogo } from './Icons';
import { PageRoute } from './Header';

interface FooterProps {
  lang: Lang;
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const t = T[lang];

  return (
    <footer className="bg-[#0C0C0C] text-[#F7F4EE] border-t border-white/10 pt-14 pb-24 sm:pb-14">
      <div className="yanthram-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="Yanthram"
            >
              <YanthramLogo dark />
            </a>
            <p className="text-sm text-[#F7F4EE]/75 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <p className="text-sm font-bold text-[#F5B800]">
              {t.footer.servingKerala}
            </p>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-sm font-bold text-[#F7F4EE] tracking-wide">
              {t.footer.contactHeading}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F7F4EE]/80">
              <li>
                <a
                  href={CONTACT.telHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#F5B800] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F5B800] shrink-0" />
                  <span>{CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.mailtoHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#F5B800] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#F5B800] shrink-0" />
                  <span>{CONTACT.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-[#F7F4EE]/70">
                <MapPin className="w-4 h-4 text-[#F5B800] shrink-0 mt-0.5" />
                <span>
                  {t.footer.addressLabel}: {CONTACT.address}
                </span>
              </li>
            </ul>
          </div>

          {/* Quick section links */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-bold text-[#F7F4EE] tracking-wide">
              {t.footer.linksHeading}
            </h2>
            <ul className="space-y-2 text-sm text-[#F7F4EE]/75">
              <li>
                <a
                  href={`/machines.html?lang=${lang}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('machines');
                  }}
                  className="hover:text-[#F5B800] transition-colors"
                >
                  {t.nav.machines}
                </a>
              </li>
              {[
                { label: t.nav.howItWorks, hash: '#how-it-works' },
                { label: t.nav.owners, hash: '#owners' },
                { label: t.nav.kerala, hash: '#kerala-districts' },
                { label: t.nav.faq, hash: '#faq' },
              ].map((item) => (
                <li key={item.hash}>
                  <a
                    href={`/${item.hash}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('home', item.hash);
                    }}
                    className="hover:text-[#F5B800] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-bold text-[#F7F4EE] tracking-wide">
              {t.footer.legalHeading}
            </h2>
            <ul className="space-y-2 text-sm text-[#F7F4EE]/75">
              <li>
                <a
                  href="/privacy.html"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('privacy');
                  }}
                  className="hover:text-[#F5B800] transition-colors"
                >
                  {t.footer.privacy}
                </a>
              </li>
              <li>
                <a
                  href="/terms.html"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('terms');
                  }}
                  className="hover:text-[#F5B800] transition-colors"
                >
                  {t.footer.terms}
                </a>
              </li>
              <li>
                <a
                  href="/data-deletion.html"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('data-deletion');
                  }}
                  className="hover:text-[#F5B800] transition-colors"
                >
                  {t.footer.dataDeletion}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom quiet bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#F7F4EE]/60">
          <p>{t.footer.copyright}</p>
          <p className="font-medium text-[#F7F4EE]/75">
            {CONTACT.website} <span aria-hidden="true">·</span> {t.footer.poweredBy}
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Button (bottom right) on every page */}
      <div className="fixed bottom-5 right-5 z-40">
        <span
          className="wa-fab__ring absolute inset-0 rounded-full bg-[#F5B800] pointer-events-none"
          aria-hidden="true"
        />
        <a
          href={getCustomerWhatsAppUrl(lang)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floatingWa.ariaLabel}
          className="wa-fab relative inline-flex items-center gap-2 bg-[#F5B800] hover:bg-[#E0A600] text-[#121212] font-extrabold text-sm px-4 sm:px-5 py-3.5 rounded-full min-h-[52px] shadow-2xl border-2 border-[#121212]/20 btn-tactile"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
          <span className="hidden sm:inline">{t.floatingWa.label}</span>
        </a>
      </div>
    </footer>
  );
}
