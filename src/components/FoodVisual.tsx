// ============================================================
// FoodVisual Component
// Displays either a real generated food photograph (with safe
// fallback if an image ever fails to load) or a colourful,
// custom vector illustration for secondary food categories and
// sample educational news articles.
// ============================================================

import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { FOOD_PHOTOS, VisualKey } from '../data/menuData';

interface FoodVisualProps {
  visual: VisualKey;
  alt: string;
  className?: string;
  imgClassName?: string;
}

/** Custom SVG illustration for Chinese Food (warm noodles & dumplings bowl) */
function ChineseIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      role="img"
      aria-label="Illustration of steaming noodles bowl and chopsticks"
    >
      <defs>
        <linearGradient id="bgChinese" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF1D6" />
          <stop offset="100%" stopColor="#FCD9A5" />
        </linearGradient>
        <linearGradient id="bowlRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#B91C1C" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bgChinese)" />
      {/* Soft warm table shadow */}
      <ellipse cx="200" cy="242" rx="115" ry="18" fill="#D97706" opacity="0.18" />
      {/* Steam ribbons */}
      <path
        d="M155 110 C145 88, 168 72, 155 50"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M200 100 C188 76, 214 60, 200 36"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M245 112 C236 90, 256 76, 244 54"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Chopsticks */}
      <line x1="215" y1="158" x2="318" y2="62" stroke="#78350F" strokeWidth="7" strokeLinecap="round" />
      <line x1="232" y1="164" x2="334" y2="86" stroke="#92400E" strokeWidth="7" strokeLinecap="round" />
      {/* Noodle mound */}
      <ellipse cx="200" cy="158" rx="88" ry="38" fill="#FDE68A" />
      <path
        d="M132 156 Q165 130 202 150 T268 152"
        fill="none"
        stroke="#D97706"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M142 142 Q178 118 214 140 T262 138"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M158 168 Q195 148 232 166"
        fill="none"
        stroke="#B45309"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Fresh veggies & spring onion rings */}
      <circle cx="164" cy="148" r="7" fill="#DC2626" />
      <circle cx="222" cy="144" r="6.5" fill="#16A34A" />
      <circle cx="192" cy="136" r="6" fill="#EA580C" />
      <circle cx="242" cy="154" r="5.5" fill="#15803D" />
      <rect x="172" y="156" width="16" height="6" rx="3" transform="rotate(-18 172 156)" fill="#16A34A" />
      {/* Bowl body */}
      <path
        d="M98 160 C98 220, 140 242, 200 242 C260 242, 302 220, 302 160 Z"
        fill="url(#bowlRed)"
      />
      {/* Decorative golden rim stripe */}
      <path
        d="M104 176 Q200 198 296 176"
        fill="none"
        stroke="#FCD34D"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <ellipse cx="200" cy="160" rx="102" ry="12" fill="none" stroke="#FFF6E6" strokeWidth="4" />
      {/* Bowl foot */}
      <rect x="164" y="236" width="72" height="12" rx="6" fill="#991B1B" />
    </svg>
  );
}

/** Custom SVG illustration for Beverages (Mango Lassi & Citrus Cooler) */
function BeveragesIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      role="img"
      aria-label="Illustration of mango lassi and sparkling citrus cooler"
    >
      <defs>
        <linearGradient id="bgBev" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF7E0" />
          <stop offset="100%" stopColor="#FED7AA" />
        </linearGradient>
        <linearGradient id="mangoGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id="berryGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bgBev)" />
      <ellipse cx="200" cy="246" rx="126" ry="16" fill="#EA580C" opacity="0.16" />
      {/* Back glass: citrus berry fizz */}
      <g transform="translate(215, 76)">
        <line x1="48" y1="18" x2="68" y2="-36" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
        <path d="M12 18 L84 18 L74 162 C73 169 67 174 60 174 L36 174 C29 174 23 169 22 162 Z" fill="#FFFFFF" opacity="0.88" />
        <path d="M18 68 L78 68 L70 156 C69 162 64 166 58 166 L38 166 C32 166 27 162 26 156 Z" fill="url(#berryGrad)" />
        {/* Ice cubes */}
        <rect x="28" y="84" width="18" height="18" rx="4" transform="rotate(-12 28 84)" fill="#FFFFFF" opacity="0.55" />
        <rect x="48" y="108" width="16" height="16" rx="4" transform="rotate(14 48 108)" fill="#FFFFFF" opacity="0.48" />
        {/* Lime slice on rim */}
        <circle cx="80" cy="20" r="20" fill="#16A34A" />
        <circle cx="80" cy="20" r="15" fill="#BEF264" />
      </g>
      {/* Front glass: mango lassi */}
      <g transform="translate(102, 92)">
        <line x1="40" y1="12" x2="22" y2="-40" stroke="#DC2626" strokeWidth="8" strokeLinecap="round" />
        <path d="M12 16 L104 16 L92 146 C91 154 84 160 76 160 L40 160 C32 160 25 154 24 146 Z" fill="#FFFFFF" opacity="0.94" />
        <path d="M18 42 L98 42 L88 140 C87 146 82 152 75 152 L41 152 C34 152 29 146 28 140 Z" fill="url(#mangoGrad)" />
        {/* Creamy swirl cap */}
        <ellipse cx="58" cy="42" rx="40" ry="9" fill="#FEF3C7" />
        {/* Mint leaves */}
        <ellipse cx="64" cy="30" rx="14" ry="7" transform="rotate(-24 64 30)" fill="#16A34A" />
        <ellipse cx="78" cy="33" rx="12" ry="6" transform="rotate(20 78 33)" fill="#22C55E" />
        {/* Orange slice */}
        <circle cx="16" cy="22" r="18" fill="#F97316" />
        <circle cx="16" cy="22" r="13" fill="#FDE047" />
      </g>
      {/* Subtle bubbles */}
      <circle cx="152" cy="182" r="4" fill="#FFFFFF" opacity="0.65" />
      <circle cx="170" cy="204" r="3" fill="#FFFFFF" opacity="0.55" />
      <circle cx="268" cy="188" r="4" fill="#FFFFFF" opacity="0.6" />
    </svg>
  );
}

/** Custom SVG editorial artwork for Food News articles */
function NewsIllustration({ variant }: { variant: 'fermentation' | 'spices' | 'rainbow' }) {
  if (variant === 'fermentation') {
    return (
      <svg viewBox="0 0 400 250" className="h-full w-full" role="img" aria-label="Fluffy idli and crispy dosa illustration">
        <defs>
          <linearGradient id="newsFermBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF7E6" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="url(#newsFermBg)" />
        {/* Banana leaf */}
        <ellipse cx="200" cy="148" rx="145" ry="66" fill="#22C55E" opacity="0.88" />
        <line x1="65" y1="148" x2="335" y2="148" stroke="#15803D" strokeWidth="3" opacity="0.45" />
        {/* Crispy folded dosa */}
        <polygon points="88,162 215,96 244,174" fill="#D97706" />
        <polygon points="88,162 215,96 226,132" fill="#F59E0B" />
        {/* Soft white idlis */}
        <ellipse cx="265" cy="134" rx="34" ry="20" fill="#FFFDF9" />
        <ellipse cx="265" cy="128" rx="32" ry="17" fill="#FFFFFF" />
        <ellipse cx="235" cy="166" rx="32" ry="18" fill="#FFFDF9" />
        <ellipse cx="235" cy="161" rx="30" ry="15" fill="#FFFFFF" />
        {/* Air bubbles motif */}
        <circle cx="145" cy="64" r="10" fill="#FFFFFF" opacity="0.7" />
        <circle cx="174" cy="48" r="6" fill="#FFFFFF" opacity="0.8" />
        <circle cx="298" cy="70" r="8" fill="#FFFFFF" opacity="0.65" />
      </svg>
    );
  }
  if (variant === 'spices') {
    return (
      <svg viewBox="0 0 400 250" className="h-full w-full" role="img" aria-label="Colourful bowls of Indian spices">
        <defs>
          <linearGradient id="newsSpiceBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFEDD5" />
            <stop offset="100%" stopColor="#FECACA" />
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="url(#newsSpiceBg)" />
        {/* Three spice bowls */}
        <g transform="translate(115, 130)">
          <circle r="48" fill="#7C2D12" />
          <circle r="40" fill="#F59E0B" />
          <circle cx="-10" cy="-6" r="14" fill="#FCD34D" opacity="0.65" />
        </g>
        <g transform="translate(215, 98)">
          <circle r="42" fill="#7C2D12" />
          <circle r="34" fill="#DC2626" />
          <circle cx="8" cy="-8" r="12" fill="#FCA5A5" opacity="0.45" />
        </g>
        <g transform="translate(285, 152)">
          <circle r="44" fill="#7C2D12" />
          <circle r="36" fill="#16A34A" />
          <circle cx="-8" cy="-6" r="11" fill="#86EFAC" opacity="0.45" />
        </g>
        {/* Star anise accent */}
        <circle cx="196" cy="186" r="10" fill="#92400E" />
        <circle cx="196" cy="186" r="4" fill="#FDE68A" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full" role="img" aria-label="Colourful fruits and vegetables rainbow">
      <defs>
        <linearGradient id="newsRainBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#newsRainBg)" />
      {/* Layered rainbow arcs */}
      <path d="M70 210 A130 130 0 0 1 330 210" fill="none" stroke="#DC2626" strokeWidth="20" strokeLinecap="round" />
      <path d="M98 210 A102 102 0 0 1 302 210" fill="none" stroke="#EA580C" strokeWidth="20" strokeLinecap="round" />
      <path d="M126 210 A74 74 0 0 1 274 210" fill="none" stroke="#F59E0B" strokeWidth="20" strokeLinecap="round" />
      <path d="M154 210 A46 46 0 0 1 246 210" fill="none" stroke="#16A34A" strokeWidth="20" strokeLinecap="round" />
      {/* Fresh produce dots */}
      <circle cx="96" cy="88" r="14" fill="#DC2626" />
      <circle cx="308" cy="82" r="16" fill="#F97316" />
      <circle cx="200" cy="44" r="11" fill="#F59E0B" />
    </svg>
  );
}

export function FoodVisual({ visual, alt, className = '', imgClassName = '' }: FoodVisualProps) {
  const [hasError, setHasError] = useState(false);

  // Render custom crisp vector artwork for non-photo slots
  if (visual === 'chinese') {
    return (
      <div className={`overflow-hidden ${className}`}>
        <ChineseIllustration />
      </div>
    );
  }
  if (visual === 'beverages') {
    return (
      <div className={`overflow-hidden ${className}`}>
        <BeveragesIllustration />
      </div>
    );
  }
  if (visual === 'news-fermentation') {
    return (
      <div className={`overflow-hidden ${className}`}>
        <NewsIllustration variant="fermentation" />
      </div>
    );
  }
  if (visual === 'news-spices') {
    return (
      <div className={`overflow-hidden ${className}`}>
        <NewsIllustration variant="spices" />
      </div>
    );
  }
  if (visual === 'news-rainbow') {
    return (
      <div className={`overflow-hidden ${className}`}>
        <NewsIllustration variant="rainbow" />
      </div>
    );
  }

  const photoSrc = FOOD_PHOTOS[visual];

  // Styled fallback container so broken image icons never appear
  if (!photoSrc || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-orange-100 via-amber-50 to-yellow-100 text-orange-700 ${className}`}
      >
        <Utensils className="h-8 w-8" aria-hidden="true" />
        <span className="px-4 text-center text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-cream ${className}`}>
      <img
        src={photoSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-transform duration-300 ease-out ${imgClassName}`}
      />
    </div>
  );
}
