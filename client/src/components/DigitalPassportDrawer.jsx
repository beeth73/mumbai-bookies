import React, { useEffect, useState } from 'react';

const BADGES = [['First Sitting', 1, 'Visa No. 1'], ['Five Sundays', 5, 'Visa No. 5'], ['Full Card', 10, 'Visa No. 10']];

/** Slide-over passport: accession seal, 10 stamp rings, details; flips to visas and badges. */
export default function DigitalPassportDrawer({ open, onClose, pass, user, onSignOut }) {
  const [flipped, setFlipped] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;

  const name = pass?.name || user?.user_metadata?.name || user?.email?.split('@')[0] || 'Reader';
  const stamps = Math.min(pass?.stampsCount ?? 1, 10);
  const row = (k, v) => (
    <div className="flex justify-between gap-4 border-b border-dashed border-[#8A6342] py-1.5 font-mono text-xs">
      <span className="uppercase text-[#8A6342]">{k}</span><span className="text-right font-bold text-[#2B1A10]">{v || '—'}</span>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[90] flex justify-end bg-black/50" onClick={onClose}>
      <aside role="dialog" aria-modal="true" aria-label="Digital passport" onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md overflow-y-auto border-l-4 border-[#2B1A10] bg-[#F6EEDD] p-6 shadow-[-8px_0_0_#17120E]">
        <div className="mb-4 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
          <span className="text-[#FF5722]">Reader’s passport • {flipped ? 'Visas & badges' : 'Page one'}</span>
          <button type="button" onClick={onClose} aria-label="Close" className="text-2xl leading-none text-[#2B1A10] hover:text-[#FF5722]">×</button>
        </div>

        {!flipped ? (
          <div className="border-4 border-[#2B1A10] bg-[#FFF9EC] p-5 shadow-[6px_6px_0_#17120E]">
            <div className="mb-4 text-center font-serif text-2xl text-[#2B1A10]">Mumbai Bookies</div>
            <div className="mx-auto mb-3 grid h-32 w-32 place-items-center rounded-full border-4 border-double border-[#2B1A10] bg-[#F3E7CC] text-center shadow-[inset_2px_2px_6px_rgba(0,0,0,.25),inset_-2px_-2px_4px_rgba(255,255,255,.8)]">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-widest text-[#6B4A30]">Accession</div>
                <div className="font-mono text-base font-bold leading-tight text-[#2B1A10]">{pass?.accessionId || '—'}</div>
                {pass?.isVip && <div className="keep-orange mt-1 font-mono text-[9px] font-bold uppercase text-[#FF5722]">Patron</div>}
              </div>
            </div>
            <h3 className="mb-3 text-center font-serif text-3xl text-[#2B1A10]">{name}</h3>
            {row('WhatsApp', pass?.phone)}{row('Current volume', pass?.currentBook)}{row('Home sanctuary', pass?.homeSanctuary || 'Cooperage Bandstand Garden')}
            <div className="mb-2 mt-5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#6B4A30]">Attendance • {stamps} / 10</div>
            <div className="grid grid-cols-5 gap-2">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className={`grid aspect-square place-items-center rounded-full border-2 font-mono text-xs ${i < stamps ? 'keep-orange border-[#FF5722] bg-[#FF5722] font-bold text-white shadow-[0_0_12px_#FF5722]' : 'border-dashed border-[#8A6342] text-[#8A6342]'}`}>{i < stamps ? '✓' : i + 1}</div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3 border-4 border-[#2B1A10] bg-[#FFF9EC] p-5 shadow-[6px_6px_0_#17120E]">
            <p className="font-serif text-sm text-[#6B4A30]">Visas are stamped into your passport as the card fills.</p>
            {BADGES.map(([t, need, visa]) => {
              const got = stamps >= need;
              return (
                <div key={t} className={`flex items-center gap-3 border-2 p-3 ${got ? 'border-[#2B1A10]' : 'border-dashed border-[#8A6342] opacity-60'}`}>
                  <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 font-serif text-lg ${got ? 'keep-orange border-[#FF5722] text-[#FF5722]' : 'border-[#8A6342] text-[#8A6342]'}`}>{need}</div>
                  <div><div className="font-serif text-lg text-[#2B1A10]">{t}</div><div className="font-mono text-[10px] uppercase text-[#8A6342]">{visa} • {got ? 'Stamped' : `${need} stamps needed`}</div></div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-5 flex gap-3">
          <button type="button" onClick={() => setFlipped(!flipped)} className="flex-1 border-2 border-[#2B1A10] bg-[#FFF9EC] py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-[#2B1A10] shadow-[3px_3px_0_#17120E]">Flip passport ⇄</button>
          <button type="button" onClick={onSignOut} className="border-2 border-[#2B1A10] px-4 py-2.5 font-mono text-xs font-bold uppercase text-[#FF5722]">Sign out</button>
        </div>
      </aside>
    </div>
  );
}