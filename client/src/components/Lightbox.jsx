import React, { useEffect, useState, useCallback } from 'react';

const sel = 'img[src*="bookiesindia.org"]';

/** Instagram-web style lightbox: click any photo to enlarge; arrows/swipe/Esc to navigate. */
export default function Lightbox() {
  const [list, setList] = useState([]);
  const [i, setI] = useState(null);

  useEffect(() => {
    const onClick = (e) => {
      const img = e.target.closest && e.target.closest(sel);
      if (!img) return;
      const all = [...document.querySelectorAll(sel)].map((n) => ({ src: n.src, alt: n.alt }));
      setList(all);
      setI(all.findIndex((x) => x.src === img.src));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const close = useCallback(() => setI(null), []);
  const go = useCallback((d) => setI((v) => (v === null ? v : (v + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (i === null) return undefined;
    const key = (e) => (e.key === 'Escape' ? close() : e.key === 'ArrowRight' ? go(1) : e.key === 'ArrowLeft' ? go(-1) : null);
    window.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [i, close, go]);

  const [x0, setX0] = useState(null);
  const btn = 'absolute flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-2xl text-white backdrop-blur hover:bg-white/30';

  return (
    <>
      <style>{`${sel}{cursor:zoom-in}`}</style>
      {i !== null && list[i] && (
        <div
          role="dialog" aria-modal="true" aria-label="Enlarged photo"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-10"
          onClick={close}
          onTouchStart={(e) => setX0(e.touches[0].clientX)}
          onTouchEnd={(e) => { if (x0 !== null) { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); setX0(null); } }}
        >
          <button aria-label="Close" className={`${btn} right-4 top-4`} onClick={close}>×</button>
          {list.length > 1 && <button aria-label="Previous" className={`${btn} left-3 top-1/2 -translate-y-1/2`} onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>}
          {list.length > 1 && <button aria-label="Next" className={`${btn} right-3 top-1/2 -translate-y-1/2`} onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>}
          <img src={list[i].src} alt={list[i].alt} onClick={(e) => e.stopPropagation()} className="max-h-full max-w-full cursor-default rounded-sm border-4 border-[#FFF6DF] object-contain shadow-2xl" />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs text-white/70">{i + 1} / {list.length}</div>
        </div>
      )}
    </>
  );
}