import React from 'react';
import { BalconyReaders } from './IllustratedReaders';

const LEAVES = [
  { l: '8%', d: '0s', t: '9s' }, { l: '22%', d: '2s', t: '11s' }, { l: '41%', d: '5s', t: '10s' },
  { l: '63%', d: '1s', t: '12s' }, { l: '80%', d: '4s', t: '9.5s' }, { l: '92%', d: '6s', t: '11s' },
];

/** Rain-tree canopy (top-left), animated falling leaves, 3D marquee, balustrade with readers. */
export default function FacadeHeader() {
  return (
    <header className="relative overflow-hidden border-b-4 border-[#2B1A10] bg-gradient-to-b from-[#CFE0E6] via-[#F5EBD2] to-[#F6EEDD] pt-12 text-center">
      <style>{`
        @keyframes mb-fall { 0%{transform:translate(0,-20px) rotate(0)} 50%{transform:translate(24px,160px) rotate(160deg)} 100%{transform:translate(-10px,320px) rotate(320deg);opacity:0} }
        @keyframes mb-steam { 0%,100%{opacity:.2;transform:translateY(2px)} 50%{opacity:.9;transform:translateY(-3px)} }
        .mb-leaf{animation:mb-fall var(--t) linear var(--d) infinite;opacity:.9}
        .mb-steam{animation:mb-steam 2.4s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){.mb-leaf,.mb-steam{animation:none}}
      `}</style>

      {/* Warm amber lamp cones */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-2 left-[18%] h-64 w-40 [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)] bg-gradient-to-b from-amber-200/30 to-transparent" />
        <div className="absolute -top-2 right-[18%] h-64 w-40 [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)] bg-gradient-to-b from-amber-200/30 to-transparent" />
      </div>

      {/* Rain-tree canopy */}
      <svg viewBox="0 0 300 250" fill="none" className="pointer-events-none absolute left-0 top-0 z-20 h-72 w-64 sm:w-96 select-none" aria-hidden="true">
        <path d="M-20 20 Q80 40 140 100 T220 160" stroke="#2B2118" strokeWidth="12" strokeLinecap="round" />
        <path d="M120 85 Q180 50 240 70" stroke="#2B2118" strokeWidth="6" strokeLinecap="round" />
        <g fill="#4F7942" stroke="#1A1A1E" strokeWidth="1.2">
          {[[140, 80, -20], [160, 70, 30], [190, 60, -15], [220, 75, 45], [250, 80, 10], [180, 110, -40], [210, 130, 25], [250, 170, 60]].map(([x, y, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx="14" ry="7" transform={`rotate(${r} ${x} ${y})`} />
          ))}
        </g>
      </svg>

      {/* Falling leaves */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        {LEAVES.map((v, i) => (
          <span key={i} className="mb-leaf absolute top-0 block h-2.5 w-5 rounded-[50%] border border-[#2B1A10] bg-amber-600" style={{ left: v.l, '--d': v.d, '--t': v.t }} />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-stone-500">— Salle de lecture publique • Est. 1 Septembre 2024 —</p>
        <h1
          className="my-4 inline-block select-none font-serif text-5xl font-black uppercase tracking-tight text-[#FAF4E8] sm:text-7xl md:text-8xl"
          style={{ WebkitTextStroke: '2.5px #1A1A1E', textShadow: '3px 3px 0 #1A1A1E, 6px 6px 0 #FF5722, 7px 7px 0 #1A1A1E' }}
        >
          Mumbai Bookies
        </h1>
        <p className="font-serif text-lg italic tracking-wide text-stone-700 sm:text-xl">The Sunday Sanctuary at Cooperage Bandstand Garden</p>

        <div className="mt-6">
          <BalconyReaders />
          <div className="flex h-4 w-full justify-around border-t-2 border-[#2B1A10] pt-0.5" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => <div key={i} className="h-full w-1.5 bg-stone-900" />)}
          </div>
        </div>
      </div>
    </header>
  );
}