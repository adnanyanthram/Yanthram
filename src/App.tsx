/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OG_IMAGES } from './data/assets';
import { CategoryId } from './data/catalogue';
import { T } from './data/i18n';
import { LEGAL_T } from './data/legalI18n';
import { Lang } from './utils/whatsapp';
import { Header, PageRoute } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  CataloguePage,
  FeaturedMachinesSection,
} from './components/MachineCatalogueSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { OwnersSection } from './components/OwnersSection';
import { WhyYanthramSection } from './components/WhyYanthramSection';
import { KeralaMapSection } from './components/KeralaMapSection';
import { FaqAndFinalCta } from './components/FaqAndFinalCta';
import { Footer } from './components/Footer';
import { LegalPage } from './components/LegalPage';

const STORAGE_KEY = 'yanthram_lang';

function parseLang(value: string | null | undefined): Lang | null {
  if (value === 'ml' || value === 'en' || value === 'hi') return value;
  return null;
}

function detectInitialPage(): PageRoute {
  const path = window.location.pathname.toLowerCase();
  if (path.includes('machines')) return 'machines';
  if (path.includes('privacy')) return 'privacy';
  if (path.includes('terms')) return 'terms';
  if (path.includes('data-deletion')) return 'data-deletion';
  const bodyPage = document.body.getAttribute('data-page');
  if (
    bodyPage === 'machines' ||
    bodyPage === 'privacy' ||
    bodyPage === 'terms' ||
    bodyPage === 'data-deletion'
  ) {
    return bodyPage;
  }
  return 'home';
}

function getInitialLanguageState(): { lang: Lang; shouldShowPicker: boolean } {
  const params = new URLSearchParams(window.location.search);
  const urlLang = parseLang(params.get('lang'));
  if (urlLang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, urlLang);
    } catch {
      // Ignore storage restrictions
    }
    return { lang: urlLang, shouldShowPicker: false };
  }

  try {
    const saved = parseLang(window.localStorage.getItem(STORAGE_KEY));
    if (saved) {
      return { lang: saved, shouldShowPicker: false };
    }
  } catch {
    // Ignore storage restrictions
  }

  return { lang: 'ml', shouldShowPicker: true };
}

function updateMetaTag(selector: string, attr: 'content', value: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attr, value);
  }
}

export default function App() {
  const [page, setPage] = useState<PageRoute>(() => detectInitialPage());
  const [catalogueCategory, setCatalogueCategory] = useState<CategoryId | 'all'>('all');
  const initialLangState = useRef(getInitialLanguageState());
  const [lang, setLang] = useState<Lang>(initialLangState.current.lang);
  const [showFirstVisitPicker, setShowFirstVisitPicker] = useState<boolean>(
    initialLangState.current.shouldShowPicker && detectInitialPage() === 'home'
  );
  const mainRef = useRef<HTMLElement>(null);

  // Sync <html lang>, <title>, meta descriptions, and Open Graph / Twitter tags instantly on language or page switch
  useEffect(() => {
    document.documentElement.lang = lang;

    const homeMeta = T[lang].meta;
    let title = homeMeta.title;
    let description = homeMeta.description;

    if (page === 'machines') {
      title = T[lang].catalogue.metaTitle;
      description = T[lang].catalogue.metaDescription;
    } else if (page === 'privacy') {
      title = LEGAL_T[lang].privacy.metaTitle;
      description = LEGAL_T[lang].privacy.metaDescription;
    } else if (page === 'terms') {
      title = LEGAL_T[lang].terms.metaTitle;
      description = LEGAL_T[lang].terms.metaDescription;
    } else if (page === 'data-deletion') {
      title = LEGAL_T[lang].dataDeletion.metaTitle;
      description = LEGAL_T[lang].dataDeletion.metaDescription;
    }

    document.title = title;
    updateMetaTag('meta[name="description"]', 'content', description);
    updateMetaTag('meta[property="og:title"]', 'content', title);
    updateMetaTag('meta[property="og:description"]', 'content', description);
    updateMetaTag('meta[property="og:locale"]', 'content', homeMeta.ogLocale);
    updateMetaTag('meta[property="og:image"]', 'content', OG_IMAGES[lang]);
    updateMetaTag('meta[name="twitter:title"]', 'content', title);
    updateMetaTag('meta[name="twitter:description"]', 'content', description);
  }, [lang, page]);

  // Listen for browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setPage(detectInitialPage());
      const params = new URLSearchParams(window.location.search);
      const urlLang = parseLang(params.get('lang'));
      if (urlLang) setLang(urlLang);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Optional GSAP + ScrollTrigger section polish (non-blocking, respects prefers-reduced-motion)
  useEffect(() => {
    if (page !== 'home') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ctx: gsap.Context | null = null;
    try {
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('main section[aria-labelledby]').forEach((sec) => {
          if (sec.id === 'hero') return;
          gsap.fromTo(
            sec.querySelectorAll('h2'),
            { y: 18, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sec,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });
      }, mainRef);
    } catch {
      // Site remains 100% functional without GSAP
    }

    return () => {
      try {
        ctx?.revert();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, [page]);

  const handleChangeLang = (nextLang: Lang) => {
    setLang(nextLang);
    setShowFirstVisitPicker(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage restrictions
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextLang);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history errors in restricted contexts
    }
  };

  const handleNavigate = (targetPage: PageRoute, hash?: string) => {
    const pathMap: Record<PageRoute, string> = {
      home: '/',
      machines: '/machines.html',
      privacy: '/privacy.html',
      terms: '/terms.html',
      'data-deletion': '/data-deletion.html',
    };

    if (targetPage === 'machines') {
      setCatalogueCategory('all');
    }

    const nextPath = pathMap[targetPage];
    const query = `?lang=${lang}`;
    const fullUrl = `${nextPath}${query}${hash ?? ''}`;

    try {
      window.history.pushState({}, '', fullUrl);
    } catch {
      // Ignore history errors
    }

    setPage(targetPage);

    if (hash) {
      window.setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenCatalogue = (category?: CategoryId) => {
    setCatalogueCategory(category ?? 'all');
    const query = `?lang=${lang}`;
    try {
      window.history.pushState({}, '', `/machines.html${query}`);
    } catch {
      // Ignore history errors
    }
    setPage('machines');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#121212]">
      <a href="#main-content" className="skip-link">
        {T[lang].skipToContent}
      </a>

      <Header
        lang={lang}
        onChangeLang={handleChangeLang}
        page={page}
        onNavigate={handleNavigate}
      />

      <main id="main-content" ref={mainRef} className="flex-1">
        {page === 'home' ? (
          <>
            <HeroSection
              lang={lang}
              showFirstVisitPicker={showFirstVisitPicker}
              onSelectInitialLang={handleChangeLang}
            />
            <FeaturedMachinesSection
              lang={lang}
              onOpenCatalogue={handleOpenCatalogue}
            />
            <HowItWorksSection lang={lang} />
            <OwnersSection lang={lang} />
            <WhyYanthramSection lang={lang} />
            <KeralaMapSection lang={lang} />
            <FaqAndFinalCta lang={lang} />
          </>
        ) : page === 'machines' ? (
          <CataloguePage
            key={catalogueCategory}
            lang={lang}
            initialCategory={catalogueCategory}
            onNavigate={handleNavigate}
          />
        ) : (
          <LegalPage lang={lang} type={page} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />
    </div>
  );
}
