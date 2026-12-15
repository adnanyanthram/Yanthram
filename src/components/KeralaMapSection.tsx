import React, { useState } from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { SCENE_ASSETS } from '../data/assets';
import { KERALA_DISTRICTS, KeralaDistrict } from '../data/districts';
import { T } from '../data/i18n';
import { getDistrictWhatsAppUrl, Lang } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

interface KeralaMapSectionProps {
  lang: Lang;
}

/**
 * Stylized accurate silhouette path for Kerala (360 x 640 viewBox)
 */
const KERALA_OUTLINE_PATH =
  'M 80 30 L 122 44 L 146 84 L 182 106 L 194 148 L 182 184 L 222 230 L 236 276 L 210 314 L 258 362 L 266 420 L 246 472 L 234 522 L 256 594 L 224 612 L 194 558 L 176 502 L 148 450 L 146 392 L 154 342 L 136 286 L 126 228 L 100 176 L 86 122 L 66 64 Z';

export function KeralaMapSection({ lang }: KeralaMapSectionProps) {
  const t = T[lang];
  const [hoveredDistrict, setHoveredDistrict] = useState<KeralaDistrict | null>(
    KERALA_DISTRICTS[7] // Default preview highlight: Ernakulam
  );

  // Build connecting light-trail spine through all 14 districts
  const trailPoints = KERALA_DISTRICTS.map((d) => `${d.x},${d.y}`).join(' ');

  return (
    <section
      id="kerala-districts"
      aria-labelledby="kerala-heading"
      className="relative yanthram-section bg-[#121212] text-[#F7F4EE] overflow-hidden"
    >
      {/* Photorealistic Aerial Kerala Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={SCENE_ASSETS.keralaAerial}
          alt={t.keralaMap.imageAlt}
          width={1920}
          height={1080}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/90 via-[#121212]/72 to-[#121212]/95" />
      </div>

      <div className="yanthram-container relative z-10">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="text-sm font-bold text-[#F5B800] mb-2">
            {t.keralaMap.eyebrow}
          </p>
          <h2
            id="kerala-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F7F4EE] tracking-tight mb-3"
          >
            {t.keralaMap.title}
          </h2>
          <p className="text-base text-[#F7F4EE]/80">{t.keralaMap.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Kerala 14-District SVG Map */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[380px] rounded-2xl bg-[#161E1B]/80 backdrop-blur-md border border-white/12 p-4 sm:p-5 shadow-2xl">
              <p className="text-xs font-semibold text-[#F5B800] text-center mb-2">
                {t.keralaMap.tapHint}
              </p>

              <svg
                viewBox="0 0 360 640"
                className="w-full h-auto max-h-[540px] mx-auto overflow-visible"
                role="img"
                aria-label={t.keralaMap.title}
              >
                {/* Kerala state outline */}
                <path
                  d={KERALA_OUTLINE_PATH}
                  fill="#1F5E45"
                  fillOpacity="0.42"
                  stroke="#F5B800"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />

                {/* Glowing light trail connecting all 14 districts */}
                <polyline
                  points={trailPoints}
                  fill="none"
                  stroke="#F5B800"
                  strokeOpacity="0.45"
                  strokeWidth="1.8"
                  strokeDasharray="5 5"
                />

                {/* 14 Interactive District Pins */}
                {KERALA_DISTRICTS.map((district, index) => {
                  const isFocused = hoveredDistrict?.id === district.id;
                  const href = getDistrictWhatsAppUrl(lang, district.name[lang]);
                  const labelX = district.labelAlign === 'left' ? district.x - 14 : district.x + 14;
                  const anchor = district.labelAlign === 'left' ? 'end' : 'start';

                  return (
                    <a
                      key={district.id}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setHoveredDistrict(district)}
                      onFocus={() => setHoveredDistrict(district)}
                      aria-label={`${district.name[lang]} — ${t.keralaMap.bookInDistrict}`}
                      className="cursor-pointer focus:outline-none"
                    >
                      {/* Animated subtle pulse ring */}
                      <circle
                        cx={district.x}
                        cy={district.y}
                        r={isFocused ? 13 : 9}
                        fill="#F5B800"
                        fillOpacity={isFocused ? 0.35 : 0.16}
                        className="district-pin-ring"
                        style={{ animationDelay: `${index * 180}ms` }}
                      />
                      {/* Solid core pin */}
                      <circle
                        cx={district.x}
                        cy={district.y}
                        r={isFocused ? 6.5 : 4.8}
                        fill={isFocused ? '#F5B800' : '#F7F4EE'}
                        stroke="#121212"
                        strokeWidth="2"
                      />
                      {/* Localized district label */}
                      <text
                        x={labelX}
                        y={district.y + 4}
                        textAnchor={anchor}
                        fill={isFocused ? '#F5B800' : '#F7F4EE'}
                        fontSize={isFocused ? '12.5' : '10.8'}
                        fontWeight={isFocused ? '700' : '500'}
                        style={{ paintOrder: 'stroke', stroke: '#121212', strokeWidth: 3.5 }}
                      >
                        {district.name[lang]}
                      </text>
                    </a>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right: Highlighted District Action + All 14 Interactive District Tap Cards/Chips */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {hoveredDistrict && (
              <div className="rounded-2xl bg-[#1A1A1A]/90 border border-[#F5B800]/45 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F5B800] mb-1">
                    <MapPin className="w-4 h-4" />
                    <span className="tabular-nums">{hoveredDistrict.code}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#F7F4EE]">
                    {hoveredDistrict.name[lang]}
                  </h3>
                  <p className="text-sm text-[#F7F4EE]/75 mt-1">
                    {t.keralaMap.bookInDistrict}
                  </p>
                </div>

                <a
                  href={getDistrictWhatsAppUrl(lang, hoveredDistrict.name[lang])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B800] hover:bg-[#E0A600] text-[#121212] font-bold text-sm sm:text-base px-5 py-3.5 rounded-xl min-h-[48px] shrink-0 btn-tactile"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>{hoveredDistrict.name[lang]}</span>
                </a>
              </div>
            )}

            <div>
              <h3 className="text-sm font-bold text-[#F7F4EE]/75 mb-3">
                {t.keralaMap.listHeading}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {KERALA_DISTRICTS.map((district) => {
                  const isFocused = hoveredDistrict?.id === district.id;
                  return (
                    <a
                      key={district.id}
                      href={getDistrictWhatsAppUrl(lang, district.name[lang])}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setHoveredDistrict(district)}
                      onFocus={() => setHoveredDistrict(district)}
                      className={`group flex items-center justify-between gap-2 px-3.5 py-3 rounded-xl border min-h-[48px] text-sm font-semibold transition-colors ${
                        isFocused
                          ? 'bg-[#F5B800] text-[#121212] border-[#F5B800]'
                          : 'bg-[#1B1B1B]/90 text-[#F7F4EE] border-white/12 hover:border-[#F5B800] hover:text-[#F5B800]'
                      }`}
                    >
                      <span className="truncate">{district.name[lang]}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
