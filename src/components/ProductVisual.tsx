import { useState } from 'react';

interface ProductVisualProps {
  src?: string;
  visualKey?: string;
  alt: string;
  className?: string;
  accentHex?: string;
}

function renderGarmentPlate(visualKey: string, accentHex = '#0F1B2D') {
  switch (visualKey) {
    case 'polo':
      return (
        <svg viewBox="0 0 240 180" className="w-36 h-28" fill="none" aria-hidden="true">
          <path
            d="M84 34 L104 26 L120 42 L136 26 L156 34 L188 58 L172 90 L156 80 L156 154 L84 154 L84 80 L68 90 L52 58 Z"
            fill={accentHex}
            stroke="#B8924A"
            strokeWidth="2"
          />
          <path d="M104 26 L120 56 L136 26" stroke="#F7F5F0" strokeWidth="2" />
          <line x1="120" y1="42" x2="120" y2="74" stroke="#B8924A" strokeWidth="2" />
          <circle cx="120" cy="54" r="1.8" fill="#F7F5F0" />
          <circle cx="120" cy="65" r="1.8" fill="#F7F5F0" />
        </svg>
      );
    case 'trousers':
      return (
        <svg viewBox="0 0 240 180" className="w-36 h-28" fill="none" aria-hidden="true">
          <path
            d="M82 26 L158 26 L166 156 L132 156 L120 78 L108 156 L74 156 Z"
            fill="#C8BFA8"
            stroke="#0F1B2D"
            strokeWidth="2"
          />
          <line x1="82" y1="36" x2="158" y2="36" stroke="#0F1B2D" strokeWidth="1.5" />
          <line x1="120" y1="26" x2="120" y2="54" stroke="#0F1B2D" strokeWidth="1.5" />
          <path d="M84 52 Q98 56 96 40" stroke="#B8924A" strokeWidth="1.5" />
          <path d="M156 52 Q142 56 144 40" stroke="#B8924A" strokeWidth="1.5" />
        </svg>
      );
    case 'shoes':
      return (
        <svg viewBox="0 0 240 180" className="w-40 h-28" fill="none" aria-hidden="true">
          <path
            d="M46 116 C54 78, 86 68, 118 76 C144 82, 174 88, 194 108 C198 118, 194 128, 180 130 L48 130 C42 128, 42 122, 46 116 Z"
            fill="#5C3A21"
            stroke="#0F1B2D"
            strokeWidth="2"
          />
          <path d="M46 130 L190 130 L188 138 L48 138 Z" fill="#0F1B2D" />
          <path d="M84 82 L134 104 M134 82 L84 104" stroke="#B8924A" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'watches':
      return (
        <svg viewBox="0 0 240 180" className="w-36 h-28" fill="none" aria-hidden="true">
          <rect x="104" y="18" width="32" height="36" rx="4" fill="#3B2718" stroke="#0F1B2D" strokeWidth="1.5" />
          <rect x="104" y="126" width="32" height="36" rx="4" fill="#3B2718" stroke="#0F1B2D" strokeWidth="1.5" />
          <circle cx="120" cy="90" r="38" fill="#0F1B2D" stroke="#B8924A" strokeWidth="4" />
          <circle cx="120" cy="90" r="30" fill="#0F1B2D" stroke="#B8924A" strokeWidth="1" strokeDasharray="3 5" />
          <line x1="120" y1="90" x2="120" y2="68" stroke="#F7F5F0" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="120" y1="90" x2="138" y2="96" stroke="#B8924A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="120" cy="90" r="3" fill="#B8924A" />
        </svg>
      );
    case 'winter':
      return (
        <svg viewBox="0 0 240 180" className="w-36 h-28" fill="none" aria-hidden="true">
          <path
            d="M78 36 L102 24 L138 24 L162 36 L190 74 L172 146 L154 146 L156 84 L156 154 L84 154 L84 84 L86 146 L68 146 L50 74 Z"
            fill="#374151"
            stroke="#0F1B2D"
            strokeWidth="2"
          />
          <ellipse cx="120" cy="30" rx="18" ry="8" fill="#1F2937" stroke="#B8924A" strokeWidth="1.5" />
          <line x1="88" y1="144" x2="152" y2="144" stroke="#B8924A" strokeWidth="1.5" strokeDasharray="4 3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 180" className="w-36 h-28" fill="none" aria-hidden="true">
          <path
            d="M84 34 L104 24 L136 24 L156 34 L188 64 L174 148 L156 148 L156 82 L156 156 L84 156 L84 82 L84 148 L66 148 L52 64 Z"
            fill={accentHex}
            stroke="#B8924A"
            strokeWidth="2"
          />
          <line x1="120" y1="26" x2="120" y2="84" stroke="#B8924A" strokeWidth="2" />
        </svg>
      );
  }
}

export function ProductVisual({
  src,
  visualKey = 'kurta',
  alt,
  className = '',
  accentHex = '#0F1B2D',
}: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F1EA] via-[#EFECE3] to-[#E5E1D8] p-4 select-none ${className}`}
      role="img"
      aria-label={alt}
    >
      {renderGarmentPlate(visualKey, accentHex)}
      <span className="mt-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#0F1B2D]/60">
        NAYAB STUDIO
      </span>
    </div>
  );
}
