import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpRight, ArrowRight, ArrowLeft } from 'lucide-react';
import { CATEGORY_PHOTOS } from '../data/assets';
import {
  CATEGORIES,
  CategoryId,
  FEATURED_MACHINES,
  MACHINES,
  MachineItem,
} from '../data/catalogue';
import { T } from '../data/i18n';
import {
  getMachineWhatsAppUrl,
  getOtherMachineWhatsAppUrl,
  Lang,
} from '../utils/whatsapp';
import { MachineArtwork, WhatsAppIcon } from './Icons';
import { PageRoute } from './Header';

interface FeaturedMachinesSectionProps {
  lang: Lang;
  onOpenCatalogue: (category?: CategoryId) => void;
}

interface CataloguePageProps {
  lang: Lang;
  initialCategory?: CategoryId | 'all';
  onNavigate: (page: PageRoute, hash?: string) => void;
}

function FeaturedCard({
  machine,
  lang,
  tapToBook,
}: {
  machine: MachineItem;
  lang: Lang;
  tapToBook: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 6 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <a
      href={getMachineWhatsAppUrl(lang, machine.name[lang])}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
      }}
      className="group yanthram-card flex flex-col bg-white border border-black/10 hover:border-[#F5B800] hover:shadow-[0_0_0_2px_#F5B800,0_18px_36px_-14px_rgba(18,18,18,0.22)] overflow-hidden will-change-transform"
    >
      <MachineArtwork
        slug={machine.slug}
        category={machine.category}
        variant="featured"
        alt={`${machine.name[lang]} — ${machine.use[lang]}`}
      />

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-[#121212] group-hover:text-[#B5502D] transition-colors">
            {machine.name[lang]}
          </h3>
          <p className="text-sm text-[#524F4A] mt-1.5 leading-snug">
            {machine.use[lang]}
          </p>
        </div>

        <div className="pt-2 border-t border-black/8 flex items-center justify-between text-xs sm:text-sm font-bold text-[#121212]">
          <span className="inline-flex items-center gap-1.5 text-[#1F5E45]">
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>{tapToBook}</span>
          </span>
          <ArrowUpRight className="w-4 h-4 text-[#B5502D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </a>
  );
}

/**
 * Landing page section: shows ONLY the 12 most important, fast-moving Kerala machines
 * plus a clean link to the dedicated full catalogue page (/machines.html).
 */
export function FeaturedMachinesSection({
  lang,
  onOpenCatalogue,
}: FeaturedMachinesSectionProps) {
  const t = T[lang];

  return (
    <section
      id="machines"
      aria-labelledby="featured-heading"
      className="yanthram-section bg-[#F7F4EE] text-[#121212]"
    >
      <div className="yanthram-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#B5502D] mb-2">
              {t.featured.eyebrow}
            </p>
            <h2
              id="featured-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#121212] tracking-tight mb-3"
            >
              {t.featured.title}
            </h2>
            <p className="text-base text-[#524F4A]">{t.featured.subtitle}</p>
          </div>

          <a
            href={`/machines.html?lang=${lang}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenCatalogue();
            }}
            className="inline-flex items-center justify-center gap-2 self-start md:self-auto bg-[#121212] hover:bg-[#242424] text-[#F5B800] font-bold text-sm sm:text-base px-5 py-3 rounded-xl min-h-[48px] whitespace-nowrap shrink-0 btn-tactile"
          >
            <span>{t.featured.viewAllCta}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {FEATURED_MACHINES.map((machine) => (
            <FeaturedCard
              key={machine.slug}
              machine={machine}
              lang={lang}
              tapToBook={t.featured.tapToBook}
            />
          ))}
        </div>

        {/* Dedicated Full Catalogue Callout Band */}
        <div className="mt-10 rounded-2xl bg-[#121212] text-[#F7F4EE] p-6 sm:p-8 border border-black/15">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#F7F4EE] mb-2">
                {t.featured.viewAllTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#F7F4EE]/75 leading-relaxed">
                {t.featured.viewAllSubtitle}
              </p>
            </div>

            <a
              href={`/machines.html?lang=${lang}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenCatalogue();
              }}
              className="inline-flex items-center justify-center gap-2.5 bg-[#F5B800] hover:bg-[#E0A600] text-[#121212] font-bold text-base px-6 py-4 rounded-xl min-h-[52px] shrink-0 btn-tactile"
            >
              <span>{t.featured.viewAllCta}</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </a>
          </div>

          {/* Quick-jump category buttons directly into the dedicated catalogue page */}
          <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onOpenCatalogue(cat.id)}
                className="px-3.5 py-2 rounded-lg bg-white/8 hover:bg-[#F5B800] text-[#F7F4EE]/85 hover:text-[#121212] text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors min-h-[40px] cursor-pointer"
              >
                {cat.name[lang]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Dedicated full-page Machine Catalogue (/machines.html)
 * Includes all 14 categories, 110+ machines, instant trilingual search, and WhatsApp booking links.
 */
export function CataloguePage({
  lang,
  initialCategory = 'all',
  onNavigate,
}: CataloguePageProps) {
  const t = T[lang];
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    initialCategory
  );

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: MACHINES.length };
    for (const m of MACHINES) {
      map[m.category] = (map[m.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const filteredMachines = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MACHINES.filter((m) => {
      const catOk = selectedCategory === 'all' || m.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      const haystack = `${m.name.ml} ${m.name.en} ${m.name.hi} ${m.use.ml} ${m.use.en} ${m.use.hi} ${m.keywords}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [search, selectedCategory]);

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <section
      aria-labelledby="catalogue-page-heading"
      className="bg-[#121212] text-[#F7F4EE] pt-28 pb-20 min-h-[85vh]"
    >
      <div className="yanthram-container lang-transition" key={`cat-page-${lang}`}>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#F5B800] hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.nav.backHome}</span>
        </a>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#F5B800] mb-2">
              {t.catalogue.eyebrow}
            </p>
            <h1
              id="catalogue-page-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F7F4EE] tracking-tight mb-3"
            >
              {t.catalogue.title}
            </h1>
            <p className="text-base text-[#F7F4EE]/78">
              {t.catalogue.subtitle}
            </p>
          </div>

          {/* Instant Search Box */}
          <div className="w-full lg:max-w-md">
            <div className="relative">
              <Search
                className="w-5 h-5 text-[#F5B800] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.catalogue.searchPlaceholder}
                aria-label={t.catalogue.searchPlaceholder}
                className="w-full min-h-[52px] pl-12 pr-11 py-3 rounded-xl bg-[#1E1E1E] border border-white/15 focus:border-[#F5B800] text-[#F7F4EE] placeholder:text-[#F7F4EE]/45 text-sm sm:text-base outline-none transition-colors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label={t.catalogue.searchClear}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 inline-flex items-center justify-center text-[#F7F4EE] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Horizontally Scrollable Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label={t.catalogue.eyebrow}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-7 border-b border-white/10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 min-h-[44px] transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#F5B800] text-[#121212]'
                : 'bg-[#1D1D1D] text-[#F7F4EE]/80 hover:bg-[#282828] border border-white/10'
            }`}
          >
            {t.catalogue.allCategories} ({categoryCounts.all})
          </button>

          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 min-h-[44px] transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F5B800] text-[#121212]'
                    : 'bg-[#1D1D1D] text-[#F7F4EE]/80 hover:bg-[#282828] border border-white/10'
                }`}
              >
                {cat.name[lang]} ({categoryCounts[cat.id] ?? 0})
              </button>
            );
          })}
        </div>

        {/* Active Category Context Banner with Photorealistic Cover */}
        {activeCategoryObj && (
          <div className="mb-7 rounded-2xl overflow-hidden bg-[#1B1B1B] border border-white/12">
            {CATEGORY_PHOTOS[activeCategoryObj.id] ? (
              <div className="relative min-h-[150px] sm:min-h-[180px] flex items-end p-5 sm:p-6">
                <img
                  src={CATEGORY_PHOTOS[activeCategoryObj.id]}
                  alt={activeCategoryObj.name[lang]}
                  width={1200}
                  height={400}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#121212]/95 via-[#121212]/72 to-[#121212]/35"
                  aria-hidden="true"
                />
                <div className="relative z-10 w-full flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#F5B800]">
                      {activeCategoryObj.name[lang]}
                    </h2>
                    <p className="text-sm sm:text-base text-[#F7F4EE]/85 mt-1">
                      {activeCategoryObj.summary[lang]}
                    </p>
                  </div>
                  <span className="tabular-nums text-sm font-bold text-[#F7F4EE]/85">
                    {filteredMachines.length} {t.catalogue.machineCountSuffix}
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-5 flex flex-wrap items-center justify-between gap-2 text-sm text-[#F7F4EE]/75">
                <span>
                  <strong className="text-[#F5B800]">{activeCategoryObj.name[lang]}</strong>
                  <span aria-hidden="true"> · </span>
                  <span>{activeCategoryObj.summary[lang]}</span>
                </span>
                <span className="tabular-nums text-[#F7F4EE]/60">
                  {filteredMachines.length} {t.catalogue.machineCountSuffix}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Full Machine Grid */}
        {filteredMachines.length === 0 ? (
          <div className="rounded-2xl bg-[#1B1B1B] border border-white/12 p-8 text-center">
            <h2 className="text-xl font-bold text-[#F7F4EE] mb-2">
              {t.catalogue.noResultsTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#F7F4EE]/75 max-w-lg mx-auto mb-6">
              {t.catalogue.noResultsHint}
            </p>
            <a
              href={getOtherMachineWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#F5B800] hover:bg-[#E0A600] text-[#121212] font-bold px-6 py-3.5 rounded-xl min-h-[48px] btn-tactile"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>{t.catalogue.otherCardCta}</span>
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredMachines.map((machine) => (
              <a
                key={machine.slug}
                href={getMachineWhatsAppUrl(lang, machine.name[lang])}
                target="_blank"
                rel="noopener noreferrer"
                className="group yanthram-card flex flex-col bg-[#1B1B1B] border border-white/10 hover:border-[#F5B800] overflow-hidden"
              >
                <MachineArtwork
                  slug={machine.slug}
                  category={machine.category}
                  variant="compact"
                  alt={`${machine.name[lang]} — ${machine.use[lang]}`}
                />
                <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-[#F7F4EE] group-hover:text-[#F5B800] transition-colors">
                      {machine.name[lang]}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#F7F4EE]/68 mt-1 leading-snug">
                      {machine.use[lang]}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-white/8 flex items-center justify-between text-xs font-bold text-[#F5B800]">
                    <span className="inline-flex items-center gap-1.5">
                      <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.catalogue.bookMachineAction}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </a>
            ))}

            {/* Last card in every category & at the end */}
            <a
              href={getOtherMachineWhatsAppUrl(
                lang,
                activeCategoryObj ? activeCategoryObj.name[lang] : undefined
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group yanthram-card flex flex-col justify-between p-5 bg-[#F5B800] text-[#121212] border border-[#F5B800] hover:bg-[#E0A600] min-h-[200px]"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#121212] text-[#F5B800] inline-flex items-center justify-center mb-4">
                  <WhatsAppIcon className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-extrabold leading-snug mb-2">
                  {t.catalogue.otherCardTitle}
                </h2>
                <p className="text-sm text-[#121212]/80 leading-snug">
                  {t.catalogue.otherCardSubtitle}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-black/15 flex items-center justify-between font-bold text-sm">
                <span>{t.catalogue.otherCardCta}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
