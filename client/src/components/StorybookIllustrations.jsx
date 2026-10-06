import React from 'react';

// 1. Illustrated Towering Bookshelf (Moodboard Image 5 & 6)
export function BookshelfMargin({ side = 'left', isColor = false }) {
  const books = [
    { h: 48, w: 10, pattern: 'lines', color: isColor ? '#8D6E63' : '#2A2A2E' },
    { h: 62, w: 12, pattern: 'ribbon', color: isColor ? '#D97706' : '#1F1F23' },
    { h: 54, w: 11, pattern: 'plain', color: isColor ? '#4B5563' : '#26262B' },
    { h: 70, w: 13, pattern: 'lines', color: isColor ? '#B45309' : '#1C1C20' },
    { h: 58, w: 10, pattern: 'stamp', color: isColor ? '#047857' : '#2D2D32' },
    { h: 44, w: 9, pattern: 'plain', color: isColor ? '#6B7280' : '#1E1E22' },
    { h: 66, w: 12, pattern: 'ribbon', color: isColor ? '#9A3412' : '#232327' },
  ];

  return (
    <div className={`hidden xl:flex flex-col justify-start items-center fixed top-24 bottom-12 ${side === 'left' ? 'left-3' : 'right-3'} w-14 pointer-events-none select-none opacity-40 hover:opacity-100 transition-opacity z-20`}>
      <div className="w-px h-full bg-stone-400/60 relative flex flex-col justify-between py-6">
        {/* Repeating Shelves */}
        {[1, 2, 3, 4].map((shelf) => (
          <div key={shelf} className="relative flex flex-col items-center">
            {/* Shelf Plank */}
            <div className="w-12 h-1 bg-stone-700/80 mb-0.5" />
            {/* Books on Shelf */}
            <div className="flex items-end gap-0.5 px-1">
              {books.map((b, i) => (
                <div 
                  key={i} 
                  style={{ height: `${b.h * 0.45}px`, width: `${b.w * 0.4}px`, backgroundColor: b.color }} 
                  className="border border-black/80 rounded-t-[1px] relative"
                >
                  {b.pattern === 'ribbon' && (
                    <div className="w-0.5 h-full bg-[#FF5722] mx-auto opacity-90" />
                  )}
                </div>
              ))}
            </div>
            {/* Shelf shadow */}
            <div className="w-12 h-0.5 bg-black/40" />
          </div>
        ))}
      </div>
    </div>
  );
}

// 2. Hand-Drawn Leaning Stack of Books with Coffee Cup (Moodboard Image 3 & 4)
export function PiledBooksIllustration({ isColor = false }) {
  return (
    <svg viewBox="0 0 160 100" className="w-36 h-24 select-none pointer-events-none" fill="none" stroke="currentColor" strokeWidth="1.5">
      {/* Book 1 (Bottom heavy tome) */}
      <rect x="15" y="72" width="130" height="18" rx="2" fill={isColor ? "#EFEBE9" : "#F4F0E8"} className="stroke-stone-900" />
      <line x1="20" y1="78" x2="140" y2="78" stroke="#FF5722" strokeWidth="1.5" />
      <line x1="20" y1="83" x2="140" y2="83" className="stroke-stone-400" strokeWidth="1" strokeDasharray="2 2" />

      {/* Book 2 (Middle leaning book) */}
      <g transform="rotate(-4 75 55)">
        <rect x="25" y="52" width="105" height="16" rx="2" fill={isColor ? (isColor ? "#FEF3C7" : "#FFFFFF") : "#FAF7F0"} className="stroke-stone-900" />
        <line x1="30" y1="60" x2="125" y2="60" className="stroke-stone-800" strokeWidth="1" />
      </g>

      {/* Book 3 (Top slim volume) */}
      <g transform="rotate(2 80 40)">
        <rect x="35" y="36" width="90" height="14" rx="1.5" fill={isColor ? "#DC2626" : "#26262B"} className="stroke-stone-900" />
        <line x1="40" y1="43" x2="115" y2="43" stroke="#FFFFFF" strokeWidth="1" />
      </g>

      {/* Cup of Tea / Chai on top of the books */}
      <path d="M105 24 C105 20, 115 20, 115 24 L114 34 C114 36, 106 36, 106 34 Z" fill={isColor ? "#FFFFFF" : "#FAF7F0"} className="stroke-stone-900" />
      <path d="M115 26 C118 26, 118 31, 115 31" className="stroke-stone-900" />
      {/* Rising Steam */}
      <path d="M109 17 C108 14, 111 12, 110 9" stroke="#FF5722" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

// 3. Classical Engraved Corner Flourish
export function WoodcutCorner({ position = 'top-left' }) {
  const rotation = {
    'top-left': '',
    'top-right': 'scale-x-[-1]',
    'bottom-left': 'scale-y-[-1]',
    'bottom-right': 'scale-[-1]',
  }[position];

  return (
    <svg viewBox="0 0 24 24" className={`w-5 h-5 absolute ${rotation} stroke-stone-900 fill-none pointer-events-none`} strokeWidth="1.5">
      <path d="M2 2 L22 2 M2 2 L2 22 M6 6 L16 6 M6 6 L6 16 M2 2 L8 8" />
      <circle cx="10" cy="10" r="1.5" fill="#FF5722" stroke="none" />
    </svg>
  );
}