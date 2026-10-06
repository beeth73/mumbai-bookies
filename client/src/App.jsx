import React from 'react';
import { BookOpen, ArrowUpRight, Compass, Bookmark } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#111111] antialiased selection:bg-[#FF5722] selection:text-white">
      
      {/* 1. TOP DISPATCH: Delicate, understated archival header */}
      <div className="border-b border-stone-200/80 bg-[#F4F1EA] px-6 py-2 text-[11px] font-mono tracking-wider text-stone-600 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 rounded-full bg-[#FF5722]" />
          <span className="font-semibold text-stone-900 uppercase">Dispatch 142</span>
          <span className="hidden sm:inline text-stone-400">•</span>
          <span className="hidden sm:inline">Sunday 11 Oct: Gathering under the Cooperage Bandstand canopy at 07:45 AM</span>
        </div>
        <div className="flex items-center gap-4 text-stone-500">
          <span>CHURCHGATE, BOMBAY</span>
          <span>08:00 — 10:00 AM</span>
        </div>
      </div>

      {/* 2. THE MASTHEAD: Timeless, airy, no heavy boxes */}
      <nav className="border-b border-stone-200/80 px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Subtle Bookmark Ribbon Motif */}
          <div className="relative">
            <div className="w-8 h-10 bg-[#FF5722] flex items-center justify-center text-white shadow-sm">
              <Bookmark className="w-4 h-4 fill-white" />
            </div>
          </div>
          <div>
            <h1 className="font-serif text-xl tracking-tight font-semibold text-stone-900">
              Mumbai Bookies
            </h1>
            <p className="text-[10px] font-mono tracking-widest text-stone-500 uppercase">
              The Sunday Reading Sanctuary
            </p>
          </div>
        </div>

        {/* Minimal Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider text-stone-600">
          <a href="#sanctuaries" className="hover:text-black transition-colors">Sanctuaries</a>
          <a href="#ritual" className="hover:text-black transition-colors">The Ritual</a>
          <a href="#index" className="hover:text-black transition-colors">The Bookies Index</a>
          <a href="#manifesto" className="hover:text-black transition-colors">Manifesto</a>
        </div>

        {/* Quiet, tactile CTA */}
        <div className="flex items-center gap-3">
          <button className="text-xs font-mono text-stone-600 hover:text-black px-3 py-1.5 transition-colors">
            Sign In
          </button>
          <button className="border border-stone-900 bg-stone-900 text-stone-50 px-4 py-1.5 text-xs font-mono uppercase tracking-wider hover:bg-[#FF5722] hover:border-[#FF5722] transition-colors duration-200">
            Issue Pass
          </button>
        </div>
      </nav>

      {/* 3. HERO: Breathing room, literary scale, inspired by YC + Tintin line art */}
      <main className="max-w-5xl mx-auto px-6 pt-24 pb-20">
        
        {/* Subtle Category Tag */}
        <div className="flex items-center gap-2 mb-8">
          <span className="text-[11px] font-mono tracking-widest uppercase text-stone-500">
            Sanctuary No. 01 — Cooperage Bandstand Garden
          </span>
        </div>

        {/* The Bold Editorial Thesis */}
        <h2 className="font-serif text-6xl sm:text-7xl md:text-8xl font-normal tracking-tight text-stone-950 leading-[0.98] mb-10">
          The revolution will <br />
          <span className="italic font-normal">not</span> be spoken. <br />
          It will be <span className="underline decoration-stone-300 underline-offset-8">read</span>.<span className="text-[#FF5722] text-3xl align-super ml-1 font-mono">[1]</span>
        </h2>

        {/* The Editorial Subtext & Footnote (YC style) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8 border-t border-stone-200/80">
          
          <div className="md:col-span-7">
            <p className="font-serif text-xl md:text-2xl text-stone-700 leading-relaxed font-light">
              It began with a handful of us on the grass near Churchgate, early enough that the city was still deciding whether to wake up. Now, every Sunday, hundreds gather under the rain-trees to sit in total, unbroken silence.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <button className="inline-flex items-center gap-2 border border-stone-900 bg-stone-900 text-stone-100 px-6 py-3 text-xs font-mono uppercase tracking-wider hover:bg-[#FF5722] hover:border-[#FF5722] transition-colors">
                Claim Your Ground
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button className="inline-flex items-center gap-2 text-stone-700 hover:text-black px-4 py-3 text-xs font-mono uppercase tracking-wider transition-colors">
                Explore the Circuit →
              </button>
            </div>
          </div>

          <div className="md:col-span-5 md:border-l md:border-stone-200/80 md:pl-8 flex flex-col justify-between">
            <div className="text-xs font-mono text-stone-500 leading-relaxed">
              <span className="font-bold text-stone-900">[1]</span> "In a city defined by horn blasts and relentless hustle, sitting still with an open book for two hours without transactional intent is the quietest act of defiance."
            </div>
            
            <div className="pt-6 mt-6 border-t border-stone-200/40 text-[11px] font-mono text-stone-400">
              COOPERAGE GARDEN • ASIATIC STEPS • DAVID SASSOON • JUHU BEACH
            </div>
          </div>

        </div>

      </main>

      {/* 4. METRIC STRIP: Hairline-separated editorial stats (like YC's $1.3T banner) */}
      <section className="border-y border-stone-200/80 bg-[#F4F1EA]">
        <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="font-serif text-4xl font-normal text-stone-900">08:00 AM</div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 mt-1">Sundays, Rain or Shine</div>
          </div>
          <div>
            <div className="font-serif text-4xl font-normal text-stone-900">00 dB</div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 mt-1">Decibels Spoken</div>
          </div>
          <div>
            <div className="font-serif text-4xl font-normal text-stone-900">06</div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 mt-1">Bombay Sanctuaries</div>
          </div>
          <div>
            <div className="font-serif text-4xl font-normal text-stone-900">52</div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 mt-1">Sessions Per Year</div>
          </div>
        </div>
      </section>

    </div>
  );
}