import React from 'react';

const INK = '#17120E';
const esc = (c) => c.replace(/[#[\]/(),.:%]/g, (m) => '\\' + m);
const pairs = (o, f) => Object.entries(o).map(([a, b]) => f(a, b)).join('\n');

// Tailwind arbitrary-colour classes -> B&W newsprint equivalents
const BG = { F1E6D2: 'FAF7F0', F6EEDD: 'FAF7F0', EFE2C8: 'F5EFEB', E6D5B3: 'EFE9DD', EFE1C6: 'F5EFEB', DCCBA4: 'E9E2D2', E6D3A8: 'EFE9DD', C4AE86: 'E4DCCB', FFF9EC: 'FFFFFF', F3E7CC: 'F7F4EB', C98A4B: 'E4DCCB', E8607A: 'FFFFFF' };
const TEXT = { '2B1A10': INK, '6B4A30': '3A332C', '5A3D26': '2E2823', '8A6342': '6B635A', '0B3B38': INK };
// SVG presentation-attribute colours (spines, figures, leaves, wood) -> monochrome, with a few Ember-orange volumes
const FILL = {
  B5432B: 'FF5722', C0392B: 'FF5722', '2F5D8A': '2B2622', '3B6EA5': '2B2622', D9A21B: 'E4DCCB', D4A017: 'E4DCCB',
  '3F6B3A': '4A433C', '4F7942': '4A433C', '7B4B94': '17120E', C77A2E: 'BDB4A0', E67E22: 'BDB4A0', '8E2F3A': '6B635A',
  '2E7D7A': 'F7F4EB', '2E8B8B': 'F7F4EB', '8E5B3A': '6B635A', D9A066: 'E4DCCB', E8B88A: 'F7F4EB', C98E5F: 'E4DCCB',
  A8693E: 'D6CDB9', '3B2412': '17120E', FFF4D6: 'FFFFFF', E8A33D: 'E4DCCB', F2C46B: 'F7F4EB', D9677A: 'BDB4A0', '7C86A6': 'D6CDB9', '5B3A6E': '2B2622', D63A2B: '2B2622', '4A2F5E': '2B2622', F5B820: 'F7F4EB', D9C7A3: 'E4DCCB', '8C8C99': 'BDB4A0', B8A07A: 'D6CDB9', '2A5CAA': '17120E', '9AA0A8': 'BDB4A0', F0C9A0: 'FFFFFF', '5A3419': '2B2622', FFD36B: 'E4DCCB', FFC857: 'BDB4A0', '6B5B45': 'BDB4A0',
};

/** Dual-theme engine: every component reads colours from [data-theme]; "bw" restyles the chrome, never <img>. */
export function ThemeStyles() {
  const s = '[data-theme="bw"]';
  const css = `
${pairs(BG, (a, b) => `${s} .bg-${esc(`[#${a}]`)}{background-color:#${b}!important}`)}
${pairs(TEXT, (a, b) => `${s} .text-${esc(`[#${a}]`)}{color:#${b}!important}`)}
${pairs(FILL, (a, b) => `${s} svg [fill="#${a}" i]{fill:#${b}}\n${s} svg [stroke="#${a}" i]{stroke:#${b}}`)}
${s} .border-\\[\\#2B1A10\\]{border-color:${INK}!important}
${s} .divide-\\[\\#2B1A10\\]>*{border-color:${INK}!important}
${s} .shadow-\\[4px_4px_0_\\#2B1A10\\],${s} .shadow-\\[6px_6px_0_\\#2B1A10\\]{box-shadow:6px 6px 0 ${INK}!important}
${s} .shadow-\\[3px_3px_0_\\#FF5722\\]{box-shadow:3px 3px 0 ${INK}!important}
${s} .text-\\[\\#FF5722\\]:not(.keep-orange){color:${INK}!important}
${s} .dropcap::first-letter{color:${INK}!important}
${s} header,${s} header.bg-gradient-to-b{background:#FAF7F0!important}
${s} header h1{text-shadow:3px 3px 0 ${INK},6px 6px 0 ${INK}!important}
${s} header .bg-gradient-to-b{background:linear-gradient(#E9E2D2,transparent)!important}
${s} .bg-amber-600{background-color:#6B635A!important}
${s} header p.text-\\[\\#0B3B38\\]\\/80{color:#6B635A!important}
${s} .floor-planks{background:repeating-linear-gradient(90deg,#E4DCCB 0 70px,#D6CDB9 70px 73px)!important}
${s} .sun-glow{background:radial-gradient(ellipse at center,transparent 60%,rgba(0,0,0,.10))!important}
${s} img{filter:none!important}`;
  return <style>{css}</style>;
}

/** Tactile pill switch for the sticky bar. */
export function ThemeToggle({ theme, setTheme }) {
  const seg = (on) => `px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors ${on ? 'bg-[#FF5722] text-white' : 'bg-[#FFF9EC] text-[#2B1A10] hover:bg-black/5'}`;
  return (
    <div role="group" aria-label="Colour theme" className="inline-flex overflow-hidden rounded-full border-2 border-[#2B1A10] shadow-[2px_2px_0_#17120E]">
      <button type="button" aria-pressed={theme === 'bw'} onClick={() => setTheme('bw')} className={seg(theme === 'bw')}>
        {theme === 'bw' && <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-white align-middle" />}✒️ Ink &amp; Orange
      </button>
      <button type="button" aria-pressed={theme === 'color'} onClick={() => setTheme('color')} className={`${seg(theme === 'color')} border-l-2 border-[#2B1A10]`}>
        {theme === 'color' && <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-white align-middle" />}🎨 Storybook
      </button>
    </div>
  );
}