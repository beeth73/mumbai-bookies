import React from 'react';
import { SittingReader } from './IllustratedReaders';

const INK = '#2B1A10';
const LEAVES = [
  { l: '8%', d: '0s', t: '9s' }, { l: '24%', d: '2s', t: '11s' }, { l: '47%', d: '5s', t: '10s' },
  { l: '66%', d: '1s', t: '12s' }, { l: '83%', d: '4s', t: '9.5s' }, { l: '93%', d: '6s', t: '11s' },
];

const Cloud = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#FFF4D6" stroke={INK} strokeWidth="1.6">
    <ellipse cx="0" cy="12" rx="52" ry="16" /><ellipse cx="-20" cy="0" rx="26" ry="18" /><ellipse cx="12" cy="-6" rx="32" ry="22" /><ellipse cx="38" cy="6" rx="22" ry="14" />
  </g>
);
const Bird = ({ x, y }) => <path d={`M${x} ${y} q6 -7 12 0 q6 -7 12 0`} fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />;
const Palm = ({ x }) => (
  <g stroke={INK} strokeWidth="1.4">
    <path d={`M${x} 300 Q${x + 8} 255 ${x} 208`} fill="none" stroke="#6B3E1F" strokeWidth="7" />
    <g transform={`translate(${x} 206)`} fill="#4F7942">
      {[-165, -130, -95, -60, -25, 10, 170].map((a) => <ellipse key={a} cx="28" cy="0" rx="30" ry="7" transform={`rotate(${a})`} />)}
    </g>
  </g>
);

const Arch = ({ x, w = 18, y = 300, h = 34, fill = '#5B3A6E' }) => (
  <path d={`M${x} ${y} V${y - h + 8} Q${x} ${y - h} ${x + w / 2} ${y - h - 8} Q${x + w} ${y - h} ${x + w} ${y - h + 8} V${y}Z`} fill={fill} strokeWidth="1" />
);

/** Chhatrapati Shivaji Maharaj Terminus (Victorian Gothic): ribbed dome + statue, clock gable, octagonal turrets, tiled wings, dormers. */
function MumbaiScene() {
  return (
    <svg viewBox="0 0 1200 380" className="absolute bottom-0 left-1/2 h-full w-auto -translate-x-1/2 overflow-visible" fill="none" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <Cloud x={150} y={70} s={1.2} /><Cloud x={1010} y={52} s={1.4} /><Cloud x={330} y={30} s={0.7} />
      <Bird x={380} y={90} /><Bird x={430} y={60} /><Bird x={820} y={80} /><Bird x={870} y={50} />
      {Array.from({ length: 36 }).map((_, i) => {
        const h = 80 + ((i * 37) % 90);
        return <rect key={i} x={-600 + i * 70} y={300 - h} width="54" height={h} fill="#7C86A6" />;
      })}

      {/* Gateway of India: basalt block, tall central arch, four octagonal domed turrets */}
      <g transform="translate(-60 0)" fill="#B8A07A">
        <rect x="-8" y="262" width="150" height="38" /><rect x="14" y="228" width="106" height="36" />
        <path d="M47 300 V268 Q47 244 67 240 Q87 244 87 268 V300Z" fill="#4A2F5E" />
        {[8, 30, 92, 112].map((x, i) => <g key={x}><rect x={x} y={i % 3 === 0 ? 196 : 204} width="14" height={i % 3 === 0 ? 34 : 26} /><path d={`M${x - 2} ${i % 3 === 0 ? 196 : 204} Q${x + 7} ${i % 3 === 0 ? 180 : 188} ${x + 16} ${i % 3 === 0 ? 196 : 204}Z`} fill="#F2C46B" /></g>)}
        <rect x="14" y="222" width="106" height="8" fill="#F2C46B" />
      </g>

      {/* CST wings: tiled roofs, dormers, pointed arcades */}
      <rect x="170" y="232" width="300" height="68" fill="#E8A33D" /><rect x="730" y="232" width="300" height="68" fill="#E8A33D" />
      <path d="M170 232 L184 206 H470 V232Z M730 206 H1016 L1030 232 H730Z" fill="#D9677A" />
      <path d="M184 216 H470 M186 226 H470 M730 216 H1014 M730 226 H1028" strokeWidth=".7" />
      {[230, 330, 420, 780, 880, 980].map((x) => <g key={x}><path d={`M${x - 15} 206 L${x} 182 L${x + 15} 206Z`} fill="#D9677A" /><Arch x={x - 5} w={10} y={206} h={10} fill="#5B3A6E" /></g>)}
      {Array.from({ length: 10 }).flatMap((_, i) => [178 + i * 28, 738 + i * 28].map((x) => <g key={x}><Arch x={x} y={300} h={32} /><Arch x={x} y={258} h={14} fill="#F2C46B" /></g>))}
      {[120, 1030].map((x) => <g key={x}><rect x={x} y="190" width="50" height="110" fill="#F2C46B" /><path d={`M${x - 4} 190 L${x + 25} 156 L${x + 54} 190Z`} fill="#D9677A" /><Arch x={x + 15} w={20} y={250} h={36} /></g>)}

      {/* Central drum, ribbed dome, lantern, Statue of Progress */}
      <rect x="538" y="84" width="124" height="70" fill="#F2C46B" />
      {[552, 592, 632].map((x) => <Arch key={x} x={x} w={16} y={126} h={34} />)}
      <path d="M538 84 Q538 40 600 30 Q662 40 662 84Z" fill="#E8A33D" />
      <path d="M600 30 L572 84 M600 30 V84 M600 30 L628 84 M600 30 L554 80 M600 30 L646 80" strokeWidth=".9" />
      <rect x="592" y="14" width="16" height="17" fill="#F2C46B" /><path d="M600 14 V6" /><circle cx="600" cy="4" r="3" fill="#F2C46B" />
      {[538, 662].map((x) => <path key={x} d={`M${x - 6} 88 L${x} 66 L${x + 6} 88Z`} fill="#7C86A6" />)}

      {/* Central block: clock gable, rose clock, tri-arched windows, grand entrance */}
      <rect x="470" y="170" width="260" height="130" fill="#F2C46B" />
      <path d="M470 170 L600 128 L730 170Z" fill="#E8A33D" />
      <rect x="548" y="150" width="104" height="14" fill="#5B3A6E" strokeWidth="1" />
      <text x="600" y="161" fontSize="9" fontWeight="700" textAnchor="middle" fill="#FFF4D6" stroke="none" letterSpacing="2">CSMT</text>
      <circle cx="600" cy="205" r="28" fill="#FFF4D6" /><circle cx="600" cy="205" r="22" stroke="#D9677A" strokeWidth="5" /><path d="M600 205 V191 M600 205 L610 209" strokeWidth="2" />
      {[540, 568, 616, 644].map((x) => <Arch key={x} x={x} w={16} y={262} h={30} />)}
      <Arch x={586} w={28} y={300} h={38} fill="#4A2F5E" />
      {[452, 722].map((x) => <g key={x}><rect x={x} y="128" width="26" height="172" fill="#F2C46B" /><path d={`M${x - 3} 128 L${x + 13} 80 L${x + 29} 128Z`} fill="#7C86A6" /><path d={`M${x} 160 H${x + 26} M${x} 200 H${x + 26} M${x} 240 H${x + 26}`} strokeWidth=".8" /><path d={`M${x + 13} 80 V70`} /></g>)}
      <path d="M735 70 V54" /><rect x="735" y="54" width="16" height="4" fill="#E8A33D" strokeWidth=".8" /><rect x="735" y="58" width="16" height="4" fill="#FFF4D6" strokeWidth=".8" /><rect x="735" y="62" width="16" height="4" fill="#4F7942" strokeWidth=".8" />

      <Palm x={338} /><Palm x={862} />

      {/* Kaali-peeli taxi and BEST bus on the road */}
      <g transform="translate(450 296)">
        <rect y="8" width="84" height="14" rx="4" fill="#17120E" /><path d="M16 8 L24 -6 H60 L70 8Z" fill="#F5B820" /><path d="M27 -3 H42 V6 H21Z M45 -3 H58 L65 6 H45Z" fill="#FFF4D6" strokeWidth="1" />
        {[18, 66].map((x) => <circle key={x} cx={x} cy="24" r="7" fill="#2B1A10" />)}
      </g>
      <g transform="translate(700 262)">
        <rect width="190" height="46" rx="7" fill="#D63A2B" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={10 + i * 29} y="8" width="22" height="14" fill="#FFF4D6" strokeWidth="1" />)}
        <rect y="28" width="190" height="5" fill="#FFF4D6" /><text x="8" y="43" fontSize="8" fontWeight="700" fill="#FFF4D6" stroke="none">BEST</text>
        {[38, 150].map((x) => <circle key={x} cx={x} cy="46" r="9" fill="#2B1A10" />)}
      </g>

      {/* Station signage: CSMT board + Churchgate indicator, chai cart */}
      <rect x="1068" y="150" width="5" height="150" fill="#2B1A10" />
      <rect x="1018" y="126" width="104" height="48" fill="#F5B820" />
      <text x="1070" y="149" fontSize="18" fontWeight="700" textAnchor="middle" fill="#17120E" stroke="none">CSMT</text>
      <text x="1070" y="166" fontSize="9" fontWeight="700" textAnchor="middle" fill="#17120E" stroke="none" textLength="88" lengthAdjust="spacingAndGlyphs">छत्रपति शिवाजी</text>
      <rect x="1090" y="182" width="92" height="30" fill="#17120E" />
      <text x="1096" y="195" fontSize="8" fontWeight="700" fill="#FFF4D6" stroke="none">CHURCHGATE</text>
      <text x="1096" y="207" fontSize="8" fontWeight="700" fill="#F5B820" stroke="none">SLOW • 12:15</text>
      <g transform="translate(930 262)">
        <rect width="72" height="38" fill="#FFF4D6" /><rect x="5" y="5" width="38" height="22" fill="#D63A2B" />
        <text x="24" y="21" fontSize="12" fontWeight="700" textAnchor="middle" fill="#FFF4D6" stroke="none">चाय</text>
        <rect x="52" y="-14" width="12" height="14" fill="#9AA0A8" /><path className="mb-steam" d="M55 -18 q-3 -6 0 -11 M61 -18 q3 -6 0 -11" strokeLinecap="round" />
        {[12, 60].map((x) => <circle key={x} cx={x} cy="40" r="5" fill="#2B1A10" />)}
      </g>

      <rect x="-2000" y="300" width="5200" height="14" fill="#D9C7A3" />
      <rect x="-2000" y="314" width="5200" height="80" fill="#4A2F5E" />
      <rect x="-2000" y="352" width="5200" height="6" fill="#F5B820" stroke="none" />
      {[200, 250, 620, 700, 1000].map((x, i) => <g key={x} fill="#8C8C99"><ellipse cx={x} cy={334 + (i % 2) * 8} rx="9" ry="5" /><circle cx={x + 8} cy={331 + (i % 2) * 8} r="3.5" /></g>)}
    </svg>
  );
}

/** Mumbai-core banner: blossom branch, marquee over teal sky, CST/Gateway street scene with readers on the pavement. */
export default function FacadeHeader() {
  return (
    <header className="relative overflow-hidden border-b-4 border-[#2B1A10] bg-[#2BBFB0] pt-12 text-center">
      <style>{`
        @keyframes mb-fall { 0%{transform:translate(0,-20px) rotate(0)} 50%{transform:translate(24px,160px) rotate(160deg)} 100%{transform:translate(-10px,320px) rotate(320deg);opacity:0} }
        @keyframes mb-steam { 0%,100%{opacity:.2;transform:translateY(2px)} 50%{opacity:.9;transform:translateY(-3px)} }
        .mb-leaf{animation:mb-fall var(--t) linear var(--d) infinite;opacity:.9}
        .mb-steam{animation:mb-steam 2.4s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){.mb-leaf,.mb-steam{animation:none}}
      `}</style>

      {/* Blossom branch (top-left) */}
      <svg viewBox="0 0 300 250" fill="none" className="pointer-events-none absolute left-0 top-0 z-20 h-60 w-56 select-none sm:h-72 sm:w-96" aria-hidden="true">
        <path d="M-20 20 Q80 40 140 100 T220 160" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path d="M120 85 Q180 50 240 70" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <g fill="#4F7942" stroke={INK} strokeWidth="1.2">
          {[[140, 80, -20], [175, 62, 30], [205, 58, -15], [225, 78, 45], [185, 112, -40], [212, 134, 25]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx="15" ry="7" transform={`rotate(${r} ${x} ${y})`} />)}
        </g>
        <g fill="#E8607A" stroke={INK} strokeWidth="1.2">
          {[[128, 96], [158, 74], [192, 70], [218, 64], [244, 72], [172, 118], [204, 124], [232, 152]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" />)}
        </g>
      </svg>

      {/* Falling petals */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        {LEAVES.map((v, i) => <span key={i} className="mb-leaf absolute top-0 block h-2.5 w-5 rounded-[50%] border border-[#2B1A10] bg-[#E8607A]" style={{ left: v.l, '--d': v.d, '--t': v.t }} />)}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[#0B3B38]">— Salle de lecture publique • Est. 1 Septembre 2024 —</p>
        <h1
          className="my-4 inline-block select-none font-serif text-5xl font-black uppercase tracking-tight text-[#F6EEDD] sm:text-7xl md:text-8xl"
          style={{ WebkitTextStroke: '2.5px #1A1A1E', textShadow: '3px 3px 0 #1A1A1E, 6px 6px 0 #FF5722, 7px 7px 0 #1A1A1E' }}
        >
          Mumbai Bookies
        </h1>
        <p className="font-serif text-lg italic tracking-wide text-[#0B3B38] sm:text-xl">The Sunday Sanctuary at Cooperage Bandstand Garden</p>
        <p className="mt-1 font-serif text-sm text-[#0B3B38]/80">मुंबई बुकीज़</p>
      </div>

      {/* Street scene with readers on the pavement */}
      <div className="relative mt-4 h-[270px] w-full sm:h-[340px] md:h-[400px]">
        <MumbaiScene />
        <div className="absolute inset-x-0 bottom-1 z-10 flex items-end justify-around px-4 md:px-24">
          {[1, 2, 3, 4, 5].map((n, i) => (
            <div key={n} className={i > 2 ? 'hidden md:block' : ''}><SittingReader i={n + 2} flip={i % 2 === 1} className="w-16 sm:w-24" /></div>
          ))}
        </div>
      </div>
    </header>
  );
}