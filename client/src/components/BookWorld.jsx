import React, { useId } from 'react';

const INK = '#2B1A10';
const SPINES = ['#B5432B', '#2F5D8A', '#D9A21B', '#3F6B3A', '#7B4B94', '#C77A2E', '#8E2F3A', '#2E7D7A'];
const grain = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .2 0 0 0 0 .1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")`;

/** Printed-paper grain, golden morning sun and page-edge vignette over the whole book. */
export function PaperGrain() {
  return (
    <>
      <style>{`.dropcap::first-letter{float:left;font-size:3.6rem;line-height:.85;padding:.2rem .5rem 0 0;font-weight:700;color:#FF5722;font-family:Georgia,serif}`}</style>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] mix-blend-multiply opacity-40" style={{ backgroundImage: grain }} />
      <div aria-hidden="true" className="sun-glow pointer-events-none fixed inset-0 z-[59]" style={{ background: 'radial-gradient(ellipse at 85% 0%, rgba(255,200,130,.14), transparent 55%), radial-gradient(ellipse at center, transparent 55%, rgba(90,50,15,.16))' }} />
    </>
  );
}

/** Three varied shelf rows = one pattern tile; it repeats down the whole section so the case is always in proportion. */
function ShelfWall() {
  const id = 'sw' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const rows = [0, 1, 2].map((r) => {
    const base = 78 * r + 70;
    const els = [];
    let x = 11, i = 0;
    while (x < 140) {
      const k = (i * 5 + r * 3) % 11;
      if (k === 7 && x < 105) {
        [[30, 0], [26, 3], [28, 1]].forEach(([w, dx], j) => els.push(<rect key={`s${i}${j}`} x={x + dx} y={base - 9 * (j + 1)} width={w} height="9" fill={SPINES[(i + j + r) % 8]} />));
        x += 34;
      } else {
        const w = 7 + ((i * 3 + r) % 5), h = 38 + ((i * 7 + r * 5) % 22);
        els.push(<rect key={i} x={x} y={base - h} width={w} height={h} fill={SPINES[(i + r * 3) % 8]} transform={k === 3 ? `rotate(-9 ${x} ${base})` : undefined} />);
        x += w + 1;
      }
      i++;
    }
    return <g key={r}>{els}<rect x="8" y={base} width="144" height="8" fill="#8E5B3A" /></g>;
  });
  return (
    <svg className="h-full w-full" fill="none" stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
      <defs><pattern id={id} width="160" height="234" patternUnits="userSpaceOnUse">{rows}</pattern></defs>
      <rect width="100%" height="100%" fill="#5A3419" />
      <rect x="8" y="10" width="144" height="100%" fill="#3B2412" stroke="none" />
      <rect x="0" y="10" width="160" height="100%" fill={`url(#${id})`} stroke="none" />
      <rect x="-2" y="0" width="164" height="10" fill="#8E5B3A" />
      <svg x="0" y="100%" overflow="visible"><rect x="-2" y="-12" width="164" height="12" fill="#8E5B3A" /></svg>
    </svg>
  );
}

function Plant() {
  return (
    <svg viewBox="0 0 60 80" className="absolute bottom-3 right-3 w-14" fill="none" stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
      <path d="M30 56 Q10 40 16 14 Q34 26 30 56Z M30 56 Q50 38 46 10 Q26 24 30 56Z M30 56 Q30 30 30 6" fill="#3F6B3A" />
      <path d="M16 56 H44 L40 78 H20Z" fill="#C77A2E" />
    </svg>
  );
}

/** Bookcase walls that run the full height of a section in the side margins (wide screens only). */
export function Shelves() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden min-[1400px]:block">
      <div className="absolute inset-y-6 left-4 w-40"><ShelfWall /><Plant /></div>
      <div className="absolute inset-y-6 right-4 w-40 [transform:scaleX(-1)]"><ShelfWall /><Plant /></div>
    </div>
  );
}

/** Page number, like the foot of a printed page. */
export function Folio({ n }) {
  return <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-serif text-xs italic text-[#8A6342]">— {n} —</div>;
}