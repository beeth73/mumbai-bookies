import React from 'react';

const INK = '#1A1A1E';
const SKINS = ['#E8B88A', '#C98E5F', '#A8693E', '#F0C9A0'];
const SHIRTS = ['#4F7942', '#3B6EA5', '#C0392B', '#D4A017', '#7B4B94', '#2E8B8B'];

/** One cross-legged reader sitting on the floor with an open book. */
export function SittingReader({ i = 0, flip = false, className = 'w-20 sm:w-28' }) {
  const skin = SKINS[i % SKINS.length];
  const shirt = SHIRTS[i % SHIRTS.length];
  return (
    <svg viewBox="0 0 60 70" className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} fill="none" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="30" cy="62" rx="26" ry="7" fill="#2B2118" fillOpacity=".12" stroke="none" />
      <path d="M6 60 Q30 46 54 60 Q30 68 6 60Z" fill="#6B5B45" />
      <path d="M20 26 Q30 20 40 26 L44 52 Q30 58 16 52Z" fill={shirt} />
      <circle cx="30" cy="15" r="8" fill={skin} />
      <path d="M22 13 Q30 3 38 13 Q30 9 22 13Z" fill={INK} />
      <path d="M20 38 L30 44 L40 38 L40 50 L30 54 L20 50Z" fill="#FAF4E8" />
      <path d="M30 44 V54" />
      <path d="M36 38 V48" stroke="#FF5722" strokeWidth="2.4" />
    </svg>
  );
}

/** Reader leaning over a balustrade: torso + head + open book, cropped at the rail. */
export function LeaningReader({ i = 0, className = 'w-16 sm:w-24' }) {
  const skin = SKINS[i % SKINS.length];
  const shirt = SHIRTS[(i + 2) % SHIRTS.length];
  return (
    <svg viewBox="0 0 50 50" className={className} fill="none" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 50 Q12 26 25 24 Q38 26 40 50Z" fill={shirt} />
      <circle cx="25" cy="13" r="8" fill={skin} />
      <path d="M17 11 Q25 1 33 11 Q25 7 17 11Z" fill={INK} />
      <path d="M12 36 L25 32 L38 36 L38 46 L25 42 L12 46Z" fill="#FAF4E8" />
      <path d="M25 32 V42" />
      <path d="M32 33 V41" stroke="#FF5722" strokeWidth="2.4" />
    </svg>
  );
}

/** Row of readers leaning over the Art Deco balcony. */
export function BalconyReaders({ count = 6 }) {
  return (
    <div className="flex justify-around items-end -mb-1 px-2" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={i % 2 ? 'hidden sm:block' : ''}>
          <LeaningReader i={i} />
        </div>
      ))}
    </div>
  );
}

/** Circle of readers sharing books on the floor (Crossword aisle ritual), with a "Chhh…" bubble. */
export function ReaderCircle() {
  const spots = [[14, 62], [30, 28], [50, 14], [70, 28], [86, 62], [50, 84]];
  return (
    <div className="relative mx-auto h-60 w-full max-w-lg sm:h-72" role="img" aria-label="Readers sitting in a circle sharing books">
      <div className="absolute inset-x-4 bottom-4 top-12 rounded-[50%] border-2 border-[#2B1A10] bg-[#C98A4B] shadow-[4px_4px_0_#2B1A10]" />
      <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 text-3xl select-none">📚</div>
      {spots.map(([x, y], i) => (
        <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: x + '%', top: y + '%' }}>
          <SittingReader i={i + 1} flip={i > 2} className="w-20 sm:w-28" />
        </div>
      ))}
      <div className="absolute -top-1 right-2 rounded-[50%] border-2 border-[#2B1A10] bg-[#FFF9EC] px-4 py-2 font-serif text-sm italic text-[#2B1A10]">Chhh…</div>
    </div>
  );
}

/** Readers lined up along the pavement. */
export function PavementReaders({ count = 5 }) {
  return (
    <div className="flex justify-around items-end" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={i > 2 ? 'hidden md:block' : ''}>
          <SittingReader i={i + 3} flip={i % 2 === 1} />
        </div>
      ))}
    </div>
  );
}