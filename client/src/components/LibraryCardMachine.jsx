import React, { useState } from 'react';
import { Bookmark, Check, Sparkles, Download, RefreshCw } from 'lucide-react';

export default function LibraryCardMachine() {
  const [name, setName] = useState('');
  const [book, setBook] = useState('');
  const [sanctuary, setSanctuary] = useState('Cooperage Bandstand');
  const [isStamped, setIsStamped] = useState(false);
  const [passNumber, setPassNumber] = useState('');
  const [stampAngle, setStampAngle] = useState(0);

  const handleIssuePass = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Generate random dossier ID and realistic stamp angle jitter (-6deg to +6deg)
    const randomId = `#MB-${Math.floor(1000 + Math.random() * 9000)}`;
    const randomAngle = Math.floor(Math.random() * 12) - 6;

    setPassNumber(randomId);
    setStampAngle(randomAngle);
    setIsStamped(true);
  };

  const handleReset = () => {
    setIsStamped(false);
    setName('');
    setBook('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      
      {/* LEFT: THE INTERACTIVE REGISTRATION DESK */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF5722] font-semibold mb-2">
            OFFICIAL READER REGISTRY
          </div>
          <h4 className="font-serif text-3xl font-normal text-stone-950 mb-3">
            Come once, and the door stays open.
          </h4>
          <p className="font-serif text-stone-600 leading-relaxed font-light text-base">
            No tickets, no fees. Enter your details to imprint your official digital borrower's card for the upcoming Sunday sitting.
          </p>
        </div>

        <form onSubmit={handleIssuePass} className="space-y-4 pt-2">
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-600 mb-1">
              Your Full Name
            </label>
            <input 
              type="text" 
              required
              placeholder="e.g. Kabir Sen"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white border border-stone-300 px-3.5 py-2.5 font-serif text-base text-stone-900 focus:outline-none focus:border-[#FF5722] transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-600 mb-1">
              What Book Are You Reading This Sunday?
            </label>
            <input 
              type="text" 
              placeholder="e.g. Suketu Mehta — Maximum City"
              value={book}
              onChange={(e) => setBook(e.target.value)}
              className="w-full bg-white border border-stone-300 px-3.5 py-2.5 font-serif text-base text-stone-900 focus:outline-none focus:border-[#FF5722] transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-600 mb-1">
              Primary Sanctuary
            </label>
            <select 
              value={sanctuary}
              onChange={(e) => setSanctuary(e.target.value)}
              className="w-full bg-white border border-stone-300 px-3 py-2.5 font-serif text-base text-stone-900 focus:outline-none focus:border-[#FF5722] transition-colors"
            >
              <option>Cooperage Bandstand Garden</option>
              <option>Asiatic Library Steps</option>
              <option>NCPA Nariman Point</option>
              <option>David Sassoon Library</option>
              <option>Juhu Beach</option>
            </select>
          </div>

          <div className="pt-2">
            {!isStamped ? (
              <button 
                type="submit"
                className="w-full border border-stone-900 bg-stone-950 text-stone-100 py-3.5 px-6 font-mono text-xs uppercase tracking-widest hover:bg-[#FF5722] hover:border-[#FF5722] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-[0.99]"
              >
                <Bookmark className="w-4 h-4 fill-white" />
                Stamp Official Reader Pass
              </button>
            ) : (
              <div className="flex gap-2">
                <button 
                  type="button"
                  onClick={handleReset}
                  className="flex-1 border border-stone-300 bg-white text-stone-700 py-2.5 text-xs font-mono uppercase tracking-wider hover:bg-stone-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Issue Another
                </button>
                <div className="px-4 py-2 bg-stone-100 border border-stone-300 text-xs font-mono text-[#FF5722] flex items-center gap-1.5 font-bold">
                  <Check className="w-4 h-4" />
                  PASS ACTIVE
                </div>
              </div>
            )}
          </div>
        </form>
      </div>

      {/* RIGHT: THE PHYSICAL VINTAGE CARD WITH REAL-TIME STAMP ACTION */}
      <div className="lg:col-span-7">
        <div className="relative border border-stone-800 bg-[#141416] text-stone-100 p-8 sm:p-10 shadow-lg overflow-hidden transition-all duration-300">
          
          {/* Subtle Archival Stamp Watermark in Background */}
          <div className="absolute right-6 top-6 opacity-5 pointer-events-none text-9xl font-serif select-none">
            MB
          </div>

          {/* Header */}
          <div className="flex justify-between items-baseline border-b border-stone-800 pb-5 mb-8">
            <div>
              <h5 className="font-serif text-2xl font-bold tracking-tight text-stone-50">
                Mumbai Bookies
              </h5>
              <p className="text-[10px] font-mono uppercase tracking-widest text-stone-400 mt-0.5">
                Sunday Reading Movement • Est. Sept 2024
              </p>
            </div>
            <div className="text-right">
              <span className="font-mono text-[11px] tracking-widest uppercase text-[#FF5722] font-semibold block">
                {isStamped ? passNumber : 'OFFICIAL PASS'}
              </span>
              <span className="font-mono text-[9px] text-stone-500 uppercase tracking-widest">
                CARD NO. 01
              </span>
            </div>
          </div>

          {/* Live Data Slots */}
          <div className="space-y-4 font-mono text-xs mb-10">
            <div className="flex justify-between border-b border-stone-800/80 pb-2">
              <span className="text-stone-500 uppercase tracking-wider">READER</span>
              <span className="text-stone-100 font-serif text-base tracking-normal">
                {name || <span className="text-stone-600 italic">Enter your name...</span>}
              </span>
            </div>
            <div className="flex justify-between border-b border-stone-800/80 pb-2">
              <span className="text-stone-500 uppercase tracking-wider">SANCTUARY</span>
              <span className="text-stone-200">{sanctuary}</span>
            </div>
            <div className="flex justify-between border-b border-stone-800/80 pb-2">
              <span className="text-stone-500 uppercase tracking-wider">CURRENT VOLUME</span>
              <span className="text-stone-200 font-serif italic text-sm">
                {book || <span className="text-stone-600 not-italic font-mono text-xs">Unspecified reading</span>}
              </span>
            </div>
          </div>

          {/* The 10 Circular Stamp Rings */}
          <div className="mb-8">
            <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-3">
              ATTENDANCE REGISTER (10 SITTINGS)
            </div>
            <div className="grid grid-cols-5 gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((slot) => {
                const isFirstSlotStamped = isStamped && slot === 1;
                return (
                  <div 
                    key={slot} 
                    className={`h-14 border rounded-full flex flex-col items-center justify-center font-mono text-xs transition-all duration-500 ${
                      isFirstSlotStamped
                        ? 'border-[#FF5722] bg-[#FF5722]/15 text-[#FF5722] font-bold scale-105 shadow-[0_0_15px_rgba(255,87,34,0.3)]'
                        : 'border-stone-800 border-dashed text-stone-600 bg-stone-900/40'
                    }`}
                  >
                    {isFirstSlotStamped ? (
                      <>
                        <Check className="w-5 h-5 stroke-[2.5]" />
                        <span className="text-[8px] uppercase tracking-tighter">SITTING 01</span>
                      </>
                    ) : (
                      <span className="opacity-40">{slot}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* THE SLAMMING ORANGE INK STAMP OVERLAY */}
          {isStamped && (
            <div 
              style={{ transform: `rotate(${stampAngle}deg)` }}
              className="absolute right-10 bottom-16 border-4 border-[#FF5722] text-[#FF5722] px-6 py-2.5 font-mono uppercase font-black text-center tracking-widest animate-in zoom-in-75 duration-200 shadow-lg pointer-events-none bg-stone-950/80 backdrop-blur-xs select-none"
            >
              <div className="text-[9px] tracking-[0.3em] border-b border-[#FF5722]/50 pb-0.5 mb-1">
                ADMIT TO SANCTUARY
              </div>
              <div className="text-xl tracking-tighter">
                VERIFIED READER
              </div>
              <div className="text-[8px] tracking-widest opacity-80 pt-0.5">
                BOMBAY • SUN 08:00 AM
              </div>
            </div>
          )}

          <div className="text-[10px] font-mono text-stone-400 text-center tracking-wider pt-2 border-t border-stone-800/80 flex items-center justify-center gap-2">
            <span>One stamp per sitting.</span>
            <span className="text-stone-600">•</span>
            <span>More stamps, more rewards.</span>
          </div>

        </div>
      </div>

    </div>
  );
}