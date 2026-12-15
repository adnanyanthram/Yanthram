import React, { useState } from 'react';
import { MACHINE_PHOTOS } from '../data/assets';
import { CategoryId } from '../data/catalogue';

export function YanthramLogo({ dark = true }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={dark ? '#1E1E1E' : '#121212'}
          stroke={dark ? 'rgba(245,184,0,0.35)' : 'none'}
          strokeWidth="2"
        />
        <path
          d="M12 46H40C42.2 46 44 47.8 44 50C44 52.2 42.2 54 40 54H12C9.8 54 8 52.2 8 50C8 47.8 9.8 46 12 46Z"
          fill="#F5B800"
        />
        <rect x="13" y="34" width="20" height="10" rx="2" fill="#F7F4EE" />
        <path
          d="M26 34L36 16L49 26"
          stroke="#F5B800"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M47 26L54 35L45 38L44 30L47 26Z" fill="#B5502D" />
        <circle cx="36" cy="16" r="3" fill="#121212" />
        <circle cx="48" cy="26" r="2.5" fill="#121212" />
      </svg>
      <span className="inline-flex items-baseline gap-2">
        <span
          className={`font-display font-extrabold tracking-tight text-xl leading-none ${
            dark ? 'text-[#F7F4EE]' : 'text-[#121212]'
          }`}
        >
          Yanthram
        </span>
        <span
          className={`font-bold text-base leading-none ${
            dark ? 'text-[#F5B800]' : 'text-[#B5502D]'
          }`}
          lang="ml"
        >
          യന്ത്രം
        </span>
      </span>
    </span>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.2C6.6 2.2 2.2 6.5 2.2 11.9C2.2 13.7 2.7 15.4 3.6 16.9L2.2 21.8L7.3 20.5C8.7 21.3 10.3 21.7 12 21.7C17.4 21.7 21.8 17.3 21.8 11.9C21.8 6.5 17.4 2.2 12 2.2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 8.3C8.5 8.3 8.1 8.5 7.9 8.8C7.6 9.2 7.3 9.9 7.5 10.9C7.8 12.1 8.6 13.5 9.8 14.6C11 15.7 12.4 16.4 13.6 16.6C14.5 16.8 15.2 16.4 15.6 16C15.9 15.7 16.1 15.2 16 14.9C15.9 14.6 14.5 14 14.2 13.9C13.9 13.8 13.7 13.9 13.5 14.2L12.9 14.9C12.7 15.1 12.5 15.1 12.2 15C11.6 14.7 10.7 14 10 13.1C9.6 12.6 9.3 12 9.2 11.7C9.1 11.4 9.2 11.2 9.4 11L9.9 10.4C10.1 10.2 10.1 9.9 10 9.6L9.4 8.6C9.3 8.4 9.1 8.3 8.8 8.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * High-precision industrial vector artwork for each of the 12 featured machines
 * and 14 equipment categories — authentic silhouettes against Kerala laterite/monsoon tones.
 */
export function MachineArtwork({
  slug,
  category,
  variant = 'featured',
  alt = '',
}: {
  slug: string;
  category: CategoryId;
  variant?: 'featured' | 'compact';
  alt?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const photoSrc = MACHINE_PHOTOS[slug];

  if (photoSrc && !imgFailed) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#181818] select-none ${
          variant === 'featured' ? 'aspect-[4/3]' : 'aspect-[16/10]'
        }`}
      >
        <img
          src={photoSrc}
          alt={alt}
          width={800}
          height={600}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>
    );
  }
  const paletteByCategory: Record<CategoryId, { bgFrom: string; bgTo: string; accent: string; soil: string }> = {
    earthmoving: { bgFrom: '#1C1917', bgTo: '#2E231D', accent: '#F5B800', soil: '#B5502D' },
    transport: { bgFrom: '#1A1817', bgTo: '#2E1E19', accent: '#F5B800', soil: '#B5502D' },
    lifting: { bgFrom: '#141B19', bgTo: '#1F332B', accent: '#F5B800', soil: '#1F5E45' },
    concrete: { bgFrom: '#161C1A', bgTo: '#1E3129', accent: '#F5B800', soil: '#1F5E45' },
    road: { bgFrom: '#1B1918', bgTo: '#31231E', accent: '#F5B800', soil: '#B5502D' },
    drilling: { bgFrom: '#141B18', bgTo: '#22362D', accent: '#F5B800', soil: '#1F5E45' },
    demolition: { bgFrom: '#1D1715', bgTo: '#352019', accent: '#F5B800', soil: '#B5502D' },
    power: { bgFrom: '#171717', bgTo: '#2A2518', accent: '#F5B800', soil: '#B5502D' },
    water: { bgFrom: '#121D1B', bgTo: '#1B3A30', accent: '#F5B800', soil: '#1F5E45' },
    tools: { bgFrom: '#1A1816', bgTo: '#2C251C', accent: '#F5B800', soil: '#B5502D' },
    scaffolding: { bgFrom: '#181818', bgTo: '#2C241E', accent: '#F5B800', soil: '#B5502D' },
    survey: { bgFrom: '#121C19', bgTo: '#1E362E', accent: '#F5B800', soil: '#1F5E45' },
    land: { bgFrom: '#131D17', bgTo: '#1F3A2A', accent: '#F5B800', soil: '#1F5E45' },
    special: { bgFrom: '#1A1718', bgTo: '#30201C', accent: '#F5B800', soil: '#B5502D' },
  };

  const p = paletteByCategory[category] ?? paletteByCategory.earthmoving;

  const renderSilhouette = () => {
    switch (slug) {
      case 'backhoe-loader':
        return (
          <g>
            {/* Front loader bucket */}
            <path d="M46 128L66 112H86L78 134H44L46 128Z" fill="#B5502D" />
            <path d="M74 114L114 96" stroke="#F5B800" strokeWidth="7" strokeLinecap="round" />
            {/* Tractor body + cab */}
            <rect x="108" y="84" width="66" height="36" rx="4" fill="#F5B800" />
            <path d="M126 52H164L172 84H120L126 52Z" fill="#2A2A2A" stroke="#F5B800" strokeWidth="4" />
            <rect x="132" y="59" width="28" height="20" rx="2" fill="#89A7B1" fillOpacity="0.45" />
            {/* Rear backhoe arm */}
            <path d="M174 100L206 54L244 88L236 120" stroke="#F5B800" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M234 116L258 124L244 138L226 128L234 116Z" fill="#B5502D" />
            {/* Wheels */}
            <circle cx="118" cy="124" r="14" fill="#181818" stroke="#F7F4EE" strokeWidth="3" />
            <circle cx="118" cy="124" r="5" fill="#F5B800" />
            <circle cx="162" cy="118" r="20" fill="#181818" stroke="#F7F4EE" strokeWidth="3.5" />
            <circle cx="162" cy="118" r="7" fill="#F5B800" />
          </g>
        );
      case 'crawler-excavator':
      case 'mini-excavator':
        return (
          <g transform={slug === 'mini-excavator' ? 'translate(24, 14) scale(0.84)' : undefined}>
            {/* Tracks */}
            <rect x="74" y="118" width="106" height="20" rx="10" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
            <circle cx="90" cy="128" r="5" fill="#F5B800" />
            <circle cx="127" cy="128" r="5" fill="#F5B800" />
            <circle cx="164" cy="128" r="5" fill="#F5B800" />
            {/* Upper house & cab */}
            <rect x="82" y="84" width="84" height="32" rx="6" fill="#F5B800" />
            <path d="M116 54H154L162 84H116V54Z" fill="#232323" stroke="#F5B800" strokeWidth="4" />
            <rect x="124" y="61" width="26" height="18" rx="2" fill="#89A7B1" fillOpacity="0.5" />
            {/* Hydraulic boom & stick */}
            <path d="M158 92L194 42L242 74L228 118" stroke="#F5B800" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M168 82L194 54" stroke="#F7F4EE" strokeWidth="3" strokeLinecap="round" />
            {/* Bucket */}
            <path d="M222 114L250 118L240 138L216 130L222 114Z" fill="#B5502D" />
          </g>
        );
      case 'tipper-taurus':
        return (
          <g>
            {/* Tipping bed raised slightly */}
            <path d="M62 66L176 52L180 108H68L62 66Z" fill="#F5B800" />
            <path d="M72 64C98 46 142 42 168 52" stroke="#B5502D" strokeWidth="14" strokeLinecap="round" />
            {/* Chassis & Cabin */}
            <rect x="64" y="108" width="166" height="12" rx="3" fill="#262626" />
            <path d="M184 68H222L234 90V116H184V68Z" fill="#F5B800" />
            <path d="M192 75H218L225 90H192V75Z" fill="#232323" />
            {/* Heavy tandem wheels */}
            <circle cx="94" cy="124" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
            <circle cx="128" cy="124" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
            <circle cx="206" cy="124" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
            <circle cx="94" cy="124" r="5" fill="#F5B800" />
            <circle cx="128" cy="124" r="5" fill="#F5B800" />
            <circle cx="206" cy="124" r="5" fill="#F5B800" />
          </g>
        );
      case 'vibratory-road-roller':
        return (
          <g>
            {/* Heavy steel front drum */}
            <circle cx="96" cy="112" r="26" fill="#C7C2B8" stroke="#F7F4EE" strokeWidth="3.5" />
            <circle cx="96" cy="112" r="10" fill="#B5502D" />
            {/* Articulated body + ROPS canopy */}
            <path d="M96 86H146L158 76H208V110H136L116 98" fill="#F5B800" />
            <path d="M148 76V46H192V76" stroke="#F7F4EE" strokeWidth="4" strokeLinejoin="round" />
            <rect x="142" y="42" width="56" height="7" rx="3" fill="#F5B800" />
            {/* Rear tyre */}
            <circle cx="196" cy="116" r="22" fill="#181818" stroke="#F7F4EE" strokeWidth="3.5" />
            <circle cx="196" cy="116" r="8" fill="#F5B800" />
          </g>
        );
      case 'hydra-crane':
        return (
          <g>
            {/* Telescopic inclined crane boom */}
            <path d="M108 98L226 36" stroke="#F5B800" strokeWidth="11" strokeLinecap="round" />
            <path d="M168 66L238 30" stroke="#F7F4EE" strokeWidth="5" strokeLinecap="round" />
            {/* Cable & Hook */}
            <line x1="234" y1="34" x2="234" y2="88" stroke="#F7F4EE" strokeWidth="2.5" strokeDasharray="4 3" />
            <path d="M228 88H240L234 100C230 104 226 100 228 96" stroke="#F5B800" strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* Steel beam load */}
            <rect x="208" y="104" width="54" height="8" rx="2" fill="#B5502D" />
            {/* Carrier body & cab */}
            <rect x="74" y="88" width="96" height="28" rx="5" fill="#F5B800" />
            <rect x="122" y="64" width="38" height="24" rx="3" fill="#232323" stroke="#F5B800" strokeWidth="3" />
            <circle cx="96" cy="122" r="16" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
            <circle cx="152" cy="122" r="16" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
          </g>
        );
      case 'self-loading-concrete-mixer':
        return (
          <g>
            {/* Rotating mixing drum */}
            <path d="M120 68L188 54L214 82L188 106H122L108 88L120 68Z" fill="#F5B800" />
            <path d="M142 63L168 106" stroke="#1F5E45" strokeWidth="6" />
            {/* Front loading shovel */}
            <path d="M60 116L94 94" stroke="#F5B800" strokeWidth="6" strokeLinecap="round" />
            <path d="M46 122L64 108L72 126H46V122Z" fill="#B5502D" />
            {/* Side cab */}
            <rect x="92" y="66" width="34" height="40" rx="4" fill="#232323" stroke="#F5B800" strokeWidth="3.5" />
            <rect x="98" y="72" width="20" height="16" rx="2" fill="#89A7B1" fillOpacity="0.5" />
            {/* 4x4 wheels */}
            <circle cx="106" cy="120" r="17" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
            <circle cx="186" cy="120" r="17" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
            <circle cx="106" cy="120" r="6" fill="#F5B800" />
            <circle cx="186" cy="120" r="6" fill="#F5B800" />
          </g>
        );
      case 'transit-mixer':
        return (
          <g>
            {/* Large RMC angled drum */}
            <path d="M62 72L158 50L184 82L154 110H72L58 92L62 72Z" fill="#F7F4EE" />
            <path d="M84 67L116 108M124 58L154 104" stroke="#F5B800" strokeWidth="8" />
            {/* Truck cab */}
            <path d="M188 70H226L238 92V116H188V70Z" fill="#F5B800" />
            <path d="M196 77H222L229 91H196V77Z" fill="#232323" />
            <rect x="64" y="108" width="174" height="10" rx="2" fill="#262626" />
            <circle cx="96" cy="124" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
            <circle cx="130" cy="124" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
            <circle cx="210" cy="124" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
          </g>
        );
      case 'boom-concrete-pump':
        return (
          <g>
            {/* Articulated Z-fold concrete boom */}
            <path d="M126 96L156 36L216 54L246 98" stroke="#F5B800" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M246 98L250 124" stroke="#B5502D" strokeWidth="4" strokeLinecap="round" />
            {/* Pump truck chassis */}
            <rect x="64" y="96" width="124" height="20" rx="4" fill="#F5B800" />
            <path d="M162 74H194L204 94V116H162V74Z" fill="#F7F4EE" />
            <rect x="170" y="80" width="20" height="14" rx="2" fill="#232323" />
            {/* Stabilizer outriggers */}
            <path d="M78 116L68 136M162 116L172 136" stroke="#F7F4EE" strokeWidth="4" strokeLinecap="round" />
            <circle cx="96" cy="124" r="13" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
            <circle cx="144" cy="124" r="13" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
          </g>
        );
      case 'tractor-trolley':
        return (
          <g>
            {/* Loaded trolley */}
            <rect x="52" y="76" width="96" height="36" rx="4" fill="#B5502D" />
            <path d="M62 76C84 62 118 62 140 76" fill="#D99B00" />
            <line x1="148" y1="108" x2="170" y2="108" stroke="#F7F4EE" strokeWidth="4" />
            <circle cx="100" cy="122" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
            {/* Tractor */}
            <rect x="172" y="82" width="58" height="28" rx="5" fill="#F5B800" />
            <rect x="174" y="64" width="22" height="18" rx="3" fill="#262626" />
            <circle cx="182" cy="116" r="20" fill="#161616" stroke="#F7F4EE" strokeWidth="3.5" />
            <circle cx="182" cy="116" r="7" fill="#F5B800" />
            <circle cx="222" cy="124" r="12" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
          </g>
        );
      case 'portable-air-compressor':
        return (
          <g>
            {/* Towable air compressor body */}
            <rect x="78" y="66" width="114" height="48" rx="10" fill="#F5B800" />
            <rect x="94" y="78" width="44" height="20" rx="3" fill="#1C1C1C" />
            <line x1="100" y1="84" x2="132" y2="84" stroke="#F5B800" strokeWidth="2.5" />
            <line x1="100" y1="92" x2="132" y2="92" stroke="#F5B800" strokeWidth="2.5" />
            {/* Tow bar */}
            <path d="M192 104H230L234 114" stroke="#F7F4EE" strokeWidth="4" strokeLinecap="round" />
            {/* Air hose & jackhammer */}
            <path d="M78 100C56 100 54 128 72 132" stroke="#B5502D" strokeWidth="4" fill="none" />
            <path d="M52 72V118M44 72H60" stroke="#F7F4EE" strokeWidth="4" strokeLinecap="round" />
            <circle cx="136" cy="120" r="17" fill="#161616" stroke="#F7F4EE" strokeWidth="3.5" />
            <circle cx="136" cy="120" r="6" fill="#F5B800" />
          </g>
        );
      case 'generator-dg-set':
        return (
          <g>
            {/* Acoustic silent DG canopy */}
            <rect x="64" y="62" width="172" height="64" rx="8" fill="#F5B800" />
            <rect x="56" y="122" width="188" height="12" rx="3" fill="#232323" />
            {/* Louver vents & control panel */}
            <rect x="82" y="76" width="54" height="34" rx="4" fill="#1C1C1C" />
            <path d="M90 84H128M90 93H128M90 102H128" stroke="#F7F4EE" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="150" y="76" width="68" height="34" rx="4" fill="#1F5E45" />
            {/* Bolt mark */}
            <path d="M188 80L178 95H186L182 106L194 91H186L188 80Z" fill="#F5B800" />
            {/* Exhaust pipe */}
            <path d="M214 62V44L224 40" stroke="#F7F4EE" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      default:
        // Category-tailored industrial emblem for compact catalogue cards
        return renderCategoryGlyph(category);
    }
  };

  return (
    <div
      className={`relative w-full overflow-hidden select-none ${
        variant === 'featured' ? 'aspect-[4/3]' : 'aspect-[16/10]'
      }`}
      style={{
        background: `linear-gradient(145deg, ${p.bgFrom} 0%, ${p.bgTo} 100%)`,
      }}
    >
      {/* Subtle architectural engineering grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.12]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${slug}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#F7F4EE"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${slug})`} />
      </svg>

      {/* Warm horizon glow + Kerala laterite ground plane */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          background: `radial-gradient(circle at 70% 28%, ${p.accent}33 0%, transparent 58%)`,
        }}
      />

      <svg
        viewBox="0 0 300 180"
        className="relative z-10 w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        aria-hidden="true"
      >
        {/* Distant coconut palm silhouette accents */}
        <path
          d="M28 138C30 112 32 92 26 70M26 70C18 66 12 70 8 76M26 70C36 62 44 66 48 72M26 70C20 58 28 52 36 54"
          stroke="#F7F4EE"
          strokeOpacity="0.14"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M270 138C268 118 266 102 272 86M272 86C262 80 256 84 252 90M272 86C282 82 288 86 292 92"
          stroke="#F7F4EE"
          strokeOpacity="0.14"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Laterite ground line */}
        <path
          d="M0 138H300V180H0V138Z"
          fill={p.soil}
          fillOpacity="0.32"
        />
        <line
          x1="0"
          y1="138"
          x2="300"
          y2="138"
          stroke="#F5B800"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        {renderSilhouette()}
      </svg>
    </div>
  );
}

function renderCategoryGlyph(category: CategoryId) {
  switch (category) {
    case 'earthmoving':
      return (
        <g>
          <rect x="86" y="114" width="90" height="18" rx="9" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
          <rect x="94" y="84" width="68" height="28" rx="5" fill="#F5B800" />
          <path d="M158 92L194 48L232 82L220 116" stroke="#F5B800" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M214 114L240 120L230 136L208 128Z" fill="#B5502D" />
        </g>
      );
    case 'transport':
      return (
        <g>
          <rect x="66" y="68" width="112" height="44" rx="5" fill="#F5B800" />
          <path d="M182 74H218L230 94V114H182V74Z" fill="#F7F4EE" />
          <circle cx="96" cy="124" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
          <circle cx="142" cy="124" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
          <circle cx="206" cy="124" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
        </g>
      );
    case 'lifting':
      return (
        <g>
          <path d="M96 124V44H212" stroke="#F5B800" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <line x1="196" y1="44" x2="196" y2="96" stroke="#F7F4EE" strokeWidth="3" strokeDasharray="4 3" />
          <rect x="174" y="96" width="44" height="14" rx="2" fill="#B5502D" />
          <rect x="76" y="122" width="48" height="14" rx="3" fill="#F7F4EE" />
        </g>
      );
    case 'concrete':
      return (
        <g>
          <path d="M96 74L168 56L194 86L164 112H102L88 92Z" fill="#F5B800" />
          <path d="M120 68L148 110" stroke="#1F5E45" strokeWidth="7" />
          <circle cx="112" cy="124" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
          <circle cx="174" cy="124" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
        </g>
      );
    case 'road':
      return (
        <g>
          <circle cx="104" cy="112" r="24" fill="#C7C2B8" stroke="#F7F4EE" strokeWidth="3" />
          <rect x="128" y="80" width="74" height="32" rx="5" fill="#F5B800" />
          <circle cx="192" cy="118" r="18" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
        </g>
      );
    case 'drilling':
      return (
        <g>
          <rect x="142" y="34" width="16" height="96" rx="3" fill="#F5B800" />
          <path d="M134 128L150 144L166 128Z" fill="#F7F4EE" />
          <rect x="94" y="92" width="48" height="34" rx="5" fill="#262626" stroke="#F5B800" strokeWidth="3" />
          <circle cx="110" cy="126" r="12" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
          <circle cx="182" cy="126" r="12" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
        </g>
      );
    case 'demolition':
      return (
        <g>
          <rect x="126" y="42" width="48" height="46" rx="6" fill="#F5B800" />
          <path d="M142 88H158L154 134H146L142 88Z" fill="#F7F4EE" />
          <path d="M112 132L134 122M188 132L166 122" stroke="#B5502D" strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'power':
      return (
        <g>
          <rect x="84" y="64" width="132" height="60" rx="8" fill="#F5B800" />
          <path d="M156 74L142 96H154L148 114L166 90H154L156 74Z" fill="#121212" />
        </g>
      );
    case 'water':
      return (
        <g>
          <circle cx="136" cy="96" r="32" fill="#F5B800" />
          <circle cx="136" cy="96" r="14" fill="#1F5E45" />
          <path d="M168 88H218V104H168" fill="#F7F4EE" />
          <path d="M136 64V44H186" stroke="#F7F4EE" strokeWidth="6" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'tools':
      return (
        <g>
          <rect x="86" y="74" width="94" height="36" rx="8" fill="#F5B800" />
          <rect x="180" y="84" width="48" height="16" rx="3" fill="#F7F4EE" />
          <circle cx="116" cy="92" r="10" fill="#1C1C1C" />
        </g>
      );
    case 'scaffolding':
      return (
        <g>
          <path d="M84 44V136M150 44V136M216 44V136" stroke="#F7F4EE" strokeWidth="5" strokeLinecap="round" />
          <path d="M84 64H216M84 104H216" stroke="#F5B800" strokeWidth="6" />
          <path d="M84 64L150 104L216 64" stroke="#B5502D" strokeWidth="3.5" fill="none" />
        </g>
      );
    case 'survey':
      return (
        <g>
          <path d="M150 76L116 136M150 76L184 136M150 76V136" stroke="#F7F4EE" strokeWidth="4" strokeLinecap="round" />
          <rect x="128" y="44" width="44" height="32" rx="5" fill="#F5B800" />
          <circle cx="150" cy="60" r="9" fill="#121212" />
        </g>
      );
    case 'land':
      return (
        <g>
          <rect x="116" y="76" width="84" height="36" rx="6" fill="#F5B800" />
          <circle cx="136" cy="116" r="20" fill="#161616" stroke="#F7F4EE" strokeWidth="3.5" />
          <circle cx="192" cy="122" r="14" fill="#161616" stroke="#F7F4EE" strokeWidth="3" />
          <path d="M86 108H116M86 108V128M98 108V128" stroke="#F7F4EE" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'special':
    default:
      return (
        <g>
          <rect x="76" y="106" width="148" height="22" rx="6" fill="#F5B800" />
          <path d="M116 106L164 46L222 68" stroke="#F7F4EE" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="164" cy="46" r="6" fill="#B5502D" />
        </g>
      );
  }
}
