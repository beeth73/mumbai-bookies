import React from 'react';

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

function Shelf() {
  let rows = [];
  for (let r = 0; r < 5; r++) {
    let x = 10, els = [];
    for (let i = 0; i < 14 && x < 142; i++) {
      const w = 7 + ((i * 3 + r) % 5), h = 42 + ((i * 7 + r * 5) % 16);
      els.push(<rect key={i} x={x} y={78 * r + 70 - h} width={w} height={h} fill={SPINES[(i + r * 3) % 8]} transform={i % 11 === 6 ? `rotate(-8 ${x} ${78 * r + 70})` : undefined} />);
      x += w + 1;
    }
    rows.push(<g key={r}>{els}<rect x="4" y={78 * r + 70} width="152" height="7" fill="#8E5B3A" /></g>);
  }
  return (
    <svg viewBox="0 0 160 440" className="w-full" fill="none" stroke={INK} strokeWidth="1.5" strokeLinejoin="round">
      <path d="M80 0 V22" /><path d="M62 44 L68 22 H92 L98 44Z" fill="#FFD36B" />
      <ellipse cx="80" cy="58" rx="60" ry="26" fill="#FFC857" fillOpacity=".25" stroke="none" />
      <rect x="2" y="60" width="156" height="388" fill="#5A3419" />
      <g strokeWidth="1.1" transform="translate(0 4)">{rows}</g>
      <path d="M118 420 Q100 380 128 360 Q130 395 118 420Z M118 420 Q140 385 150 395 Q140 415 118 420Z" fill="#3F6B3A" />
      <path d="M108 420 H132 L128 440 H112Z" fill="#C77A2E" />
    </svg>
  );
}

/** Bookshelf walls with a hanging lamp that fill the side margins on wide screens. */
export function Shelves() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 right-0 hidden overflow-hidden min-[1400px]:block">
      <div className="absolute left-4 top-10 w-40"><Shelf /></div>
      <div className="absolute right-4 top-10 w-40 [transform:scaleX(-1)]"><Shelf /></div>
    </div>
  );
}

/** Page number, like the foot of a printed page. */
export function Folio({ n }) {
  return <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-serif text-xs italic text-[#8A6342]">— {n} —</div>;
}