import React from 'react';

const INK = '#1A1A1E';
const SPINES = ['#C0392B', '#3B6EA5', '#D4A017', '#4F7942', '#7B4B94', '#2E8B8B', '#E67E22', '#8E5B3A'];

/** Flora Fountain-style row of upright paperbacks on a low wooden table. */
export function PaperbackRow({ count = 22 }) {
  return (
    <div className="w-full overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 440 60" preserveAspectRatio="xMidYMax meet" className="mx-auto w-full max-w-5xl px-6" fill="none" stroke={INK} strokeWidth="1.3">
        {Array.from({ length: count }).map((_, i) => {
          const h = 28 + ((i * 7) % 16);
          const lean = i % 9 === 4 ? -8 : 0;
          return <rect key={i} x={6 + i * 19.5} y={50 - h} width="15" height={h} fill={SPINES[i % SPINES.length]} transform={`rotate(${lean} ${13 + i * 19.5} 50)`} />;
        })}
        <rect x="0" y="50" width="440" height="9" fill="#8E5B3A" />
      </svg>
    </div>
  );
}

/** Leaning stack of deckle-edged hardcovers, with an optional saucer of steaming cutting chai. */
export function BookStack({ chai = false, className = 'w-24 sm:w-28' }) {
  return (
    <svg viewBox="0 0 100 80" className={className} fill="none" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <rect x="8" y="62" width="84" height="14" fill="#8E5B3A" />
      <rect x="14" y="62" width="72" height="3" fill="#FAF4E8" />
      <rect x="14" y="46" width="70" height="14" fill="#3B6EA5" transform="rotate(-2 50 53)" />
      <rect x="20" y="32" width="62" height="13" fill="#C0392B" transform="rotate(2 50 38)" />
      <rect x="26" y="19" width="54" height="12" fill="#4F7942" transform="rotate(-3 50 25)" />
      <path d="M40 19 V31" stroke="#FF5722" strokeWidth="3" />
      {chai && (
        <g>
          <ellipse cx="52" cy="17" rx="13" ry="3" fill="#FAF4E8" />
          <path d="M44 8 H60 L58 16 H46Z" fill="#D9A066" />
          <path className="mb-steam" d="M49 6 Q46 1 49 -3 M55 6 Q58 1 55 -3" stroke="#78716C" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

/** Rolling wooden library ladder propped against the facade. */
export function LibraryLadder({ className = 'w-16 sm:w-24' }) {
  return (
    <svg viewBox="0 0 60 140" className={className} fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M14 4 L6 132 M44 4 L52 132" stroke="#8E5B3A" strokeWidth="5" />
      <path d="M14 4 L6 132 M44 4 L52 132" />
      {[24, 46, 68, 90, 112].map((y, i) => (
        <path key={y} d={`M${12 - i * 1.3} ${y} H${46 + i * 1.3}`} stroke="#8E5B3A" strokeWidth="4" />
      ))}
      <circle cx="6" cy="136" r="4" fill="#FAF4E8" />
      <circle cx="52" cy="136" r="4" fill="#FAF4E8" />
    </svg>
  );
}

/** Desk placard. */
export function SilencePlacard() {
  return (
    <div className="inline-block border-2 border-[#2B1A10] bg-[#FAF4E8] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-stone-900 shadow-[3px_3px_0_#FF5722] -rotate-2">
      Silence Please
    </div>
  );
}

/** Full pavement scene: paperback table, stacks, chai, ladder, placard. */
export default function StreetBookstalls() {
  return (
    <div className="relative border-t-4 border-[#2B1A10] bg-[#DCCBA4] pt-3" aria-label="Pavement bookstall">
      <div className="max-w-5xl mx-auto px-6 flex items-end justify-between gap-2">
        <LibraryLadder />
        <BookStack chai />
        <div className="hidden sm:block"><SilencePlacard /></div>
        <BookStack className="w-20 sm:w-24" />
        <BookStack chai className="hidden md:block w-28" />
      </div>
      <PaperbackRow />
      <div className="floor-planks h-14 border-t-4 border-[#2B1A10] bg-[repeating-linear-gradient(90deg,#C98A4B_0_70px,#A86A33_70px_73px)]" />
    </div>
  );
}