import React, { useState } from 'react';
import { Bookmark, Check, RefreshCw, AlertCircle, Loader2 } from 'lucide-react';

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5001').replace(/\/+$/, '');

export default function LibraryCardMachine() {
  const [name, setName] = useState('');
  const [book, setBook] = useState('');
  const [sanctuary, setSanctuary] = useState('Cooperage Bandstand Garden');
  const [isStamped, setIsStamped] = useState(false);
  const [passNumber, setPassNumber] = useState('');
  const [stampAngle, setStampAngle] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleIssuePass = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      // 1. Send live POST request to our Express / MongoDB backend
      const response = await fetch(`${API_BASE_URL}/api/passes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          book: book.trim() || 'Unspecified Volume',
          sanctuary,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to imprint pass');
      }

      const data = await response.json();

      // 2. Use the database-assigned accession ID (with a legacy passNumber fallback)
      setPassNumber(data.accessionId || data.passNumber);
      
      // Dynamic realistic stamp angle jitter (-6deg to +6deg)
      const randomAngle = Math.floor(Math.random() * 12) - 6;
      setStampAngle(randomAngle);
      setIsStamped(true);
    } catch (err) {
      console.error('Submission error:', err);
      setError(err.message || 'Could not connect to Mumbai Bookies archive server.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setIsStamped(false);
    setName('');
    setBook('');
    setError(null);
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

        {error && (
          <div className="p-3 bg-red-50 border-2 border-red-800 text-red-900 text-xs font-mono flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-700" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleIssuePass} className="space-y-4 pt-2">
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-600 mb-1">
              Your Full Name
            </label>
            <input 
              type="text" 
              required
              disabled={isLoading || isStamped}
              placeholder="e.g. Kabir Sen"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white border-2 border-stone-900 px-3.5 py-2.5 font-serif text-base text-stone-900 focus:outline-none focus:border-[#FF5722] transition-colors disabled:opacity-60"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-600 mb-1">
              What Book Are You Reading This Sunday?
            </label>
            <input 
              type="text" 
              disabled={isLoading || isStamped}
              placeholder="e.g. Suketu Mehta — Maximum City"
              value={book}
              onChange={(e) => setBook(e.target.value)}
              className="w-full bg-white border-2 border-stone-900 px-3.5 py-2.5 font-serif text-base text-stone-900 focus:outline-none focus:border-[#FF5722] transition-colors disabled:opacity-60"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-600 mb-1">
              Primary Sanctuary
            </label>
            <select 
              disabled={isLoading || isStamped}
              value={sanctuary}
              onChange={(e) => setSanctuary(e.target.value)}
              className="w-full bg-white border-2 border-stone-900 px-3 py-2.5 font-serif text-base text-stone-900 focus:outline-none focus:border-[#FF5722] transition-colors disabled:opacity-60"
            >
              <option value="Cooperage Bandstand Garden">Cooperage Bandstand Garden</option>
              <option value="Asiatic Library Steps">Asiatic Library Steps</option>
              <option value="NCPA Nariman Point">NCPA Nariman Point</option>
              <option value="David Sassoon Library">David Sassoon Library</option>
              <option value="Juhu Beach">Juhu Beach</option>
            </select>
          </div>

          <div className="pt-2">
            {!isStamped ? (
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full border-2 border-stone-900 bg-stone-950 text-stone-100 py-3.5 px-6 font-mono text-xs uppercase tracking-widest hover:bg-[#FF5722] hover:border-[#FF5722] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0_#17120E] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Inking Rubber Stamp in Archives...
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4 fill-white" />
                    Stamp Official Reader Pass
                  </>
                )}
              </button>
            ) : (
              <div className="flex gap-2">
                <button 
                  type="button"
                  onClick={handleReset}
                  className="flex-1 border-2 border-stone-900 bg-white text-stone-800 py-2.5 text-xs font-mono uppercase tracking-wider hover:bg-stone-50 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-[2px_2px_0_#17120E]"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Issue Another Pass
                </button>
                <div className="px-4 py-2 bg-stone-100 border-2 border-stone-900 text-xs font-mono text-[#FF5722] flex items-center gap-1.5 font-bold shadow-[2px_2px_0_#17120E]">
                  <Check className="w-4 h-4 stroke-[3]" />
                  SAVED TO ATLAS
                </div>
              </div>
            )}
          </div>
        </form>
      </div>

      {/* RIGHT: THE PHYSICAL VINTAGE CARD WITH REAL-TIME STAMP ACTION */}
      <div className="lg:col-span-7">
        <div className="relative border-4 border-stone-900 bg-[#141416] text-stone-100 p-8 sm:p-10 shadow-[8px_8px_0_#17120E] overflow-hidden transition-all duration-300">
          
          <div className="absolute right-6 top-6 opacity-5 pointer-events-none text-9xl font-serif select-none">
            MB
          </div>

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
                {isStamped ? passNumber : 'PENDING STAMP'}
              </span>
              <span className="font-mono text-[9px] text-stone-500 uppercase tracking-widest">
                OFFICIAL ARCHIVE ENTRY
              </span>
            </div>
          </div>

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

          {/* THE REAL INK STAMP OVERLAY */}
          {isStamped && (
            <div 
              style={{ transform: `rotate(${stampAngle}deg)` }}
              className="absolute right-10 bottom-16 border-4 border-[#FF5722] text-[#FF5722] px-6 py-2.5 font-mono uppercase font-black text-center tracking-widest animate-in zoom-in-75 duration-200 shadow-lg pointer-events-none bg-stone-950/85 backdrop-blur-xs select-none"
            >
              <div className="text-[9px] tracking-[0.3em] border-b border-[#FF5722]/50 pb-0.5 mb-1">
                ADMIT TO SANCTUARY
              </div>
              <div className="text-xl tracking-tighter">
                VERIFIED READER
              </div>
              <div className="text-[8px] tracking-widest opacity-80 pt-0.5">
                BOMBAY • {passNumber}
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