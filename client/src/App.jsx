import React, { useState } from 'react';
import { Bookmark, Clock, MapPin, Sparkles, ArrowDown, BookOpen } from 'lucide-react';
import LibraryCardMachine from './components/LibraryCardMachine';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F6F1E5] text-[#1A1A1E] font-sans antialiased selection:bg-[#FF5722] selection:text-white relative overflow-x-hidden">
      
      {/* =========================================================================
          ATMOSPHERIC OVERLAY: THE RAIN-TREE CANOPY & FALLING LEAVES (Moodboard 1)
          ========================================================================= */}
      <div className="absolute top-0 left-0 w-72 sm:w-96 h-80 pointer-events-none z-30 select-none opacity-90">
        <svg viewBox="0 0 300 250" fill="none" className="w-full h-full stroke-stone-900" strokeWidth="1.5">
          {/* Main Gnarled Branch */}
          <path d="M-20 20 Q80 40 140 100 T220 160" stroke="#2B2118" strokeWidth="12" strokeLinecap="round" />
          <path d="M120 85 Q180 50 240 70" stroke="#2B2118" strokeWidth="6" strokeLinecap="round" />
          <path d="M180 130 Q230 140 270 190" stroke="#2B2118" strokeWidth="4" strokeLinecap="round" />
          {/* Ligne Claire Leaves */}
          <g fill="#4F7942" stroke="#1A1A1E" strokeWidth="1.2">
            <ellipse cx="140" cy="80" rx="14" ry="7" transform="rotate(-20 140 80)" />
            <ellipse cx="160" cy="70" rx="12" ry="6" transform="rotate(30 160 70)" />
            <ellipse cx="190" cy="60" rx="15" ry="8" transform="rotate(-15 190 60)" />
            <ellipse cx="220" cy="75" rx="13" ry="7" transform="rotate(45 220 75)" />
            <ellipse cx="250" cy="80" rx="14" ry="6" transform="rotate(10 250 80)" />
            <ellipse cx="180" cy="110" rx="16" ry="8" transform="rotate(-40 180 110)" />
            <ellipse cx="210" cy="130" rx="14" ry="7" transform="rotate(25 210 130)" />
            <ellipse cx="250" cy="170" rx="15" ry="8" transform="rotate(60 250 170)" />
            <ellipse cx="270" cy="200" rx="12" ry="6" transform="rotate(-10 270 200)" />
          </g>
          {/* Falling Leaves in the Wind */}
          <g fill="#D97706" stroke="#1A1A1E" strokeWidth="1.2">
            <ellipse cx="170" cy="180" rx="10" ry="5" transform="rotate(55 170 180)" />
            <ellipse cx="220" cy="230" rx="11" ry="5" transform="rotate(-35 220 230)" />
            <ellipse cx="110" cy="220" rx="9" ry="4" transform="rotate(20 110 220)" />
          </g>
        </svg>
      </div>

      {/* TOP BULLETIN TICKER */}
      <div className="border-b-2 border-stone-900 bg-[#EFE5D0] px-6 py-2 text-[11px] font-mono tracking-wider text-stone-800 flex flex-col sm:flex-row items-center justify-between gap-2 z-20 relative">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FF5722] animate-pulse" />
          <span className="font-bold uppercase text-stone-950">GAZETTE OFFICIELLE</span>
          <span className="text-stone-400">|</span>
          <span>NCPA Literature Festival • Saturday 24 & Sunday 25 October • 08:00 AM</span>
        </div>
        <div className="flex items-center gap-4 text-[10px] uppercase font-bold text-stone-600">
          <span>CHURCHGATE • SOUTH BOMBAY</span>
          <a href="#card" className="text-[#FF5722] underline underline-offset-2">Guichet Ouvert →</a>
        </div>
      </div>

      {/* =========================================================================
          SECTION 1: THE ARCHITECTURAL ROOFTOP & 3D ART DECO MARQUEE (LE LUXOR STYLE)
          ========================================================================= */}
      <section className="relative pt-12 pb-6 border-b-4 border-stone-900 bg-[#FAF4E8] text-center shadow-xs">
        
        {/* Sky Parapet Moulding */}
        <div className="max-w-5xl mx-auto px-6 relative">
          
          <div className="text-[10px] font-mono tracking-[0.3em] uppercase text-stone-500 mb-2">
            — SALLE DE LECTURE PUBLIQUE • EST. 1 SEPTEMBRE 2024 —
          </div>

          {/* 3D OUTLINED CLEAR-LINE MARQUEE (The "CINEMA" sign of Le Luxor) */}
          <div className="relative inline-block my-4">
            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight text-[#FAF4E8] select-none"
                style={{
                  WebkitTextStroke: '2.5px #1A1A1E',
                  textShadow: '3px 3px 0px #1A1A1E, 6px 6px 0px #FF5722, 7px 7px 0px #1A1A1E'
                }}>
              MUMBAI BOOKIES
            </h1>
          </div>

          <p className="font-serif italic text-lg sm:text-xl text-stone-700 tracking-wide mt-2">
            The Sunday Sanctuary at Cooperage Bandstand Garden
          </p>

          {/* Art Deco Roof Balustrade */}
          <div className="mt-8 border-t-2 border-stone-900 pt-1 flex justify-between items-center opacity-70">
            <div className="h-4 w-full flex justify-around">
              {[...Array(24)].map((_, i) => (
                <div key={i} className="w-1.5 h-full bg-stone-900" />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 2: UPPER FACADE WITH ARCHED WINDOWS & COLONNADES
          ========================================================================= */}
      <section className="border-b-4 border-stone-900 bg-[#F4EBD9] py-12 px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* Floor Cornice */}
          <div className="flex justify-between items-center text-[10px] font-mono tracking-[0.25em] text-stone-500 uppercase pb-4 mb-8 border-b-2 border-stone-400">
            <span>PREMIER ÉTAGE • THE UPPER READING SALOONS</span>
            <span className="text-[#FF5722] font-bold">SILENCE TOTAL: 00 dB</span>
            <span>CAPACITY: 2,000+ READERS</span>
          </div>

          {/* Row of 3 Grand Arched Windows (Showing the moodboard reading halls) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Window 1: Asiatic Steps */}
            <div className="border-2 border-stone-900 bg-white p-2 shadow-xs">
              <div className="overflow-hidden border-2 border-stone-900 rounded-t-[70px] h-64 bg-stone-100">
                <img 
                  src="https://bookiesindia.org/images/v-monuments.jpg" 
                  alt="Asiatic Steps" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="pt-3 px-1 text-center">
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#FF5722] font-bold">Fenêtre I</div>
                <div className="font-serif text-lg font-medium text-stone-900">Town Hall Colonnade</div>
                <div className="text-[11px] font-mono text-stone-500">Neoclassical stone steps at dawn</div>
              </div>
            </div>

            {/* Window 2: Century Old Libraries */}
            <div className="border-2 border-stone-900 bg-white p-2 shadow-xs">
              <div className="overflow-hidden border-2 border-stone-900 rounded-t-[70px] h-64 bg-stone-100">
                <img 
                  src="https://bookiesindia.org/images/v-libraries.jpg" 
                  alt="Old Libraries" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="pt-3 px-1 text-center">
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#FF5722] font-bold">Fenêtre II</div>
                <div className="font-serif text-lg font-medium text-stone-900">David Sassoon Hall</div>
                <div className="text-[11px] font-mono text-stone-500">Teakwood rafters & brass reading lamps</div>
              </div>
            </div>

            {/* Window 3: The Beach at Low Tide */}
            <div className="border-2 border-stone-900 bg-white p-2 shadow-xs">
              <div className="overflow-hidden border-2 border-stone-900 rounded-t-[70px] h-64 bg-stone-100">
                <img 
                  src="https://bookiesindia.org/images/v-beaches.jpg" 
                  alt="Beaches" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="pt-3 px-1 text-center">
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#FF5722] font-bold">Fenêtre III</div>
                <div className="font-serif text-lg font-medium text-stone-900">The Arabian Sea Shore</div>
                <div className="text-[11px] font-mono text-stone-500">Reading open against the morning tide</div>
              </div>
            </div>

          </div>

          {/* Classical Wrought-Iron Balcony Railing */}
          <div className="mt-8 border-t-2 border-b-2 border-stone-900 py-1.5 flex justify-around opacity-80">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="text-xs font-serif text-stone-900 select-none">✦</div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: STREET LEVEL — THE POSTER DISPLAY CASES & MAIN THEATRE ENTRANCE
          ========================================================================= */}
      <section className="py-16 px-6 bg-[#FAF4E8] border-b-4 border-stone-900">
        <div className="max-w-5xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* POSTER CASE LEFT (AFFICHE PRINCIPALE): The Manifesto */}
            <div className="lg:col-span-6 border-4 border-stone-900 bg-white p-6 shadow-xs relative">
              {/* Brass Poster Case Header Plaque */}
              <div className="border-b-2 border-stone-900 pb-3 mb-6 flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-stone-600">
                <span className="font-bold text-[#FF5722]">AFFICHE NO. 01</span>
                <span>CHURCHGATE • MANIFESTE</span>
              </div>

              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-500 mb-2">
                India’s largest reading club
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.02] text-stone-950 mb-6">
                The revolution <br />
                will <span className="italic font-normal">not</span> be spoken. <br />
                It will be read.
              </h2>

              <p className="font-serif text-lg text-stone-700 leading-relaxed font-light mb-6">
                It began with a handful of us on the grass near Churchgate, early enough that the city was still deciding whether to wake up. Now a few thousand people arrive every Sunday, find a place to sit somewhere Bombay usually keeps shut, and read without saying a word for two hours.
              </p>

              <div className="border-t-2 border-stone-200 pt-4 flex flex-wrap gap-2 text-[11px] font-mono text-stone-500">
                <span>Parks</span>•<span>Libraries</span>•<span>Factories</span>•<span>Beaches</span>•<span>Churches</span>•<span>Monuments</span>
              </div>

              {/* Poster Case Mounting Screws in corners */}
              <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-stone-900" />
              <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-stone-900" />
              <div className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-stone-900" />
              <div className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-stone-900" />
            </div>

            {/* POSTER CASE RIGHT: The Crowd Photograph */}
            <div className="lg:col-span-6 border-4 border-stone-900 bg-white p-3 shadow-xs relative">
              <div className="border-b-2 border-stone-900 pb-2 mb-3 flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-stone-600 px-1">
                <span className="font-bold text-[#FF5722]">DOCUMENTATION OFFICIELLE</span>
                <span>OCTOBRE 2026</span>
              </div>

              <div className="border-2 border-stone-900 overflow-hidden">
                <img 
                  src="https://bookiesindia.org/images/hero.jpg" 
                  alt="Hundreds of readers" 
                  className="w-full h-auto object-cover" 
                />
              </div>

              <div className="p-3 text-[11px] font-mono text-stone-600 flex justify-between items-center">
                <span className="font-bold text-stone-950">COOPERAGE BANDSTAND SANCTUARY</span>
                <span className="text-[#FF5722]">2,000+ READERS IN SILENCE</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4: THE CENTRAL TICKET BOOTH (GUICHET / PASS REGISTRY)
          ========================================================================= */}
      <section id="card" className="py-20 px-6 bg-[#EFE3CA] border-b-4 border-stone-900">
        <div className="max-w-5xl mx-auto">
          
          {/* Ticket Booth Architectural Pediment */}
          <div className="text-center mb-10">
            <div className="inline-block border-2 border-stone-900 bg-white px-6 py-1.5 font-mono text-xs uppercase tracking-[0.25em] font-bold text-stone-900 shadow-xs mb-3">
              ✦ GUICHET DES LECTEURS • ENTRÉE LIBRE ✦
            </div>
            <h3 className="font-serif text-4xl sm:text-5xl font-normal text-stone-950">
              The Reader’s Registration Window
            </h3>
            <p className="font-serif text-stone-600 mt-2 text-base">
              A physical card, handed over at your first sitting, stamped in ink every morning you turn up.
            </p>
          </div>

          {/* THE TICKET MACHINE COMPONENT EMBEDDED DIRECTLY IN THE BOOTH */}
          <div className="border-4 border-stone-900 bg-[#FAF4E8] p-6 sm:p-10 shadow-sm relative">
            <LibraryCardMachine />

            {/* Corner Rivets */}
            <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-stone-900" />
            <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-stone-900" />
            <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-stone-900" />
            <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-stone-900" />
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 5: SUNDAY PROTOCOL TIMELINE (PROGRAMME DES SÉANCES)
          ========================================================================= */}
      <section id="morning" className="py-20 px-6 bg-[#FAF4E8] border-b-4 border-stone-900">
        <div className="max-w-5xl mx-auto">
          
          <div className="border-b-2 border-stone-900 pb-4 mb-12 flex justify-between items-baseline">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF5722] font-bold mb-1">
                HORAIRE DE LA MATINÉE
              </div>
              <h3 className="font-serif text-4xl font-normal text-stone-950">
                A Sunday, hour by hour
              </h3>
            </div>
            <span className="font-mono text-xs uppercase text-stone-500 hidden sm:inline">
              RÈGLEMENT DE SILENCE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div className="border-2 border-stone-900 bg-white p-6 shadow-xs">
              <div className="font-mono text-xs font-bold text-[#FF5722] mb-1">08:00 SHARP</div>
              <h4 className="font-serif text-2xl font-medium text-stone-900 mb-2">You arrive and the talking stops</h4>
              <p className="font-serif text-stone-600 leading-relaxed font-light">
                People come in from Vasai and Dombivli, an hour and a half each way, to sit somewhere quietly with a book.
              </p>
            </div>

            <div className="border-2 border-stone-900 bg-white p-6 shadow-xs">
              <div className="font-mono text-xs font-bold text-[#FF5722] mb-1">08:00 TO 10:00</div>
              <h4 className="font-serif text-2xl font-medium text-stone-900 mb-2">Two hours</h4>
              <p className="font-serif text-stone-600 leading-relaxed font-light">
                Phones face down, spines cracked open, a room full of strangers all travelling somewhere separately.
              </p>
            </div>

            <div className="border-2 border-stone-900 bg-white p-6 shadow-xs">
              <div className="font-mono text-xs font-bold text-[#FF5722] mb-1">10:00</div>
              <h4 className="font-serif text-2xl font-medium text-stone-900 mb-2">Card stamped, tea poured</h4>
              <p className="font-serif text-stone-600 leading-relaxed font-light">
                The silence lifts and the place fills with voices, recommendations changing hands, and the slow discovery of who has been sitting six feet away all morning.
              </p>
            </div>

            <div className="border-2 border-stone-900 bg-white p-6 shadow-xs">
              <div className="font-mono text-xs font-bold text-[#FF5722] mb-1">ALL WEEK</div>
              <h4 className="font-serif text-2xl font-medium text-stone-900 mb-2">It carries on</h4>
              <p className="font-serif text-stone-600 leading-relaxed font-light">
                The groups keep going between sittings, mostly about what people just finished and what they are about to start.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 6: THE FOUNDERS IN SALON (SHANTANU, GARGI, PRITESH)
          ========================================================================= */}
      <section id="about" className="py-20 px-6 bg-[#F3EADB] border-b-4 border-stone-900">
        <div className="max-w-5xl mx-auto">
          
          <div className="border-4 border-stone-900 bg-white p-8 sm:p-12 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-5 border-2 border-stone-900 p-2 bg-stone-100">
                <img 
                  src="https://bookiesindia.org/images/team.jpg" 
                  alt="Founders" 
                  className="w-full h-auto object-cover" 
                />
                <div className="pt-2 text-center text-[10px] font-mono text-stone-500 uppercase">
                  Pritesh Singh • Gargi Sandu • Shantanu Naidu
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF5722] font-bold">
                  LES FONDATEURS
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-stone-950">
                  Three people started Mumbai Bookies on 1 September 2024.
                </h3>
                <p className="font-serif text-lg text-stone-700 leading-relaxed font-light">
                  With a single sitting in a park and no particular expectation of what would follow. It has not stopped since. It runs on volunteers, donated books, and people willing to hand over their keys for a morning.
                </p>
                <div className="pt-4 border-t-2 border-stone-200 flex flex-wrap gap-6 font-serif text-xl font-medium text-stone-950">
                  <span>Shantanu Naidu</span>
                  <span className="text-[#FF5722]">•</span>
                  <span>Gargi Sandu</span>
                  <span className="text-[#FF5722]">•</span>
                  <span>Pritesh Singh</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 7: THE MOSAIC GALLERY & THE BOOKIES LINE INSCRIPTION
          ========================================================================= */}
      <section className="py-20 px-6 bg-[#FAF4E8] border-b-4 border-stone-900">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#FF5722] font-bold">
              LA LIGNE DES LECTEURS
            </div>
            <blockquote className="font-serif text-4xl sm:text-5xl font-normal italic tracking-tight text-stone-950 leading-tight">
              “Bombay is reading again, and it is doing it without saying a word.”
            </blockquote>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              'm-anchor.jpg', 'm01.jpg', 'm02.jpg', 'm03.jpg',
              'm04.jpg', 'm05.jpg', 'm06.jpg', 'm07.jpg',
              'm08.jpg', 'm09.jpg', 'm10.jpg', 'm11.jpg',
              'm12.jpg', 'm13.jpg', 'm14.jpg', 'm15.jpg'
            ].map((file, idx) => (
              <div key={idx} className="border-2 border-stone-900 bg-white p-1 shadow-2xs hover:border-[#FF5722] transition-colors">
                <img 
                  src={`https://bookiesindia.org/images/${file}`} 
                  alt="Reader" 
                  className="w-full h-44 object-cover" 
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 8: THE COBBLESTONE PAVEMENT — THE PRESS & BOOK DRIVES (Moodboard 1)
          ========================================================================= */}
      <section className="py-20 px-6 bg-[#E8DEC7] border-b-4 border-stone-900">
        <div className="max-w-5xl mx-auto">
          
          <div className="border-b-2 border-stone-900 pb-4 mb-10 flex justify-between items-baseline">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF5722] font-bold mb-1">
                LES JOURNAUX SUR LE TROTTOIR
              </div>
              <h3 className="font-serif text-4xl font-normal text-stone-950">
                The Press Pile & The 7,000 Book Drive
              </h3>
            </div>
            <span className="font-mono text-xs uppercase text-stone-600">
              COBBLESTONE ARCHIVES
            </span>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 border-2 border-stone-900 bg-white mb-12">
            <div>
              <div className="font-serif text-4xl font-bold text-stone-950">145K</div>
              <div className="text-[11px] font-mono text-stone-600 mt-1">Instagram Followers</div>
            </div>
            <div>
              <div className="font-serif text-4xl font-bold text-stone-950">1,000+</div>
              <div className="text-[11px] font-mono text-stone-600 mt-1">Readers on Mumbai Rolls</div>
            </div>
            <div>
              <div className="font-serif text-4xl font-bold text-[#FF5722]">7,000+</div>
              <div className="text-[11px] font-mono text-stone-600 mt-1">Books to School Libraries</div>
            </div>
            <div>
              <div className="font-serif text-4xl font-bold text-stone-950">3 Hubs</div>
              <div className="text-[11px] font-mono text-stone-600 mt-1">Mumbai • Pune • Bengaluru</div>
            </div>
          </div>

          {/* Press Articles Listed as Broadsheets */}
          <div className="divide-y-2 divide-stone-900 border-2 border-stone-900 bg-white">
            {[
              { title: 'Mumbai Bookies took the sitting to Tata Garden as an official Mumbai LitFest session', outlet: 'Literature Live!, Nov 2025', img: 'p1.jpg' },
              { title: 'Beach Bookies: the club moved a whole morning of silent reading onto the sand', outlet: 'Curly Tales', img: 'p2.jpg' },
              { title: 'A thousand Mumbai readers and 7,000 books donated on to school libraries', outlet: 'Malayala Manorama', img: 'p3.jpg' },
              { title: 'Why the club exists: reviving the reading habit against a collapsing attention span', outlet: 'The CSR Journal', img: 'p4.jpg' },
            ].map((article, idx) => (
              <div key={idx} className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-stone-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-12 border-2 border-stone-900 bg-stone-100 shrink-0 overflow-hidden">
                    <img src={`https://bookiesindia.org/images/${article.img}`} alt="Press" className="w-full h-full object-cover" />
                  </div>
                  <h5 className="font-serif text-base sm:text-lg font-medium text-stone-900">{article.title}</h5>
                </div>
                <span className="text-[11px] font-mono text-[#FF5722] font-bold shrink-0">{article.outlet}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 9: COLOPHON FOOTER
          ========================================================================= */}
      <footer className="py-12 px-6 bg-[#DCD1B7] text-stone-800 font-mono text-xs">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-baseline justify-between gap-6">
          <p className="max-w-md leading-relaxed">
            Mumbai Bookies was started by Shantanu Naidu with Gargi Sandu and Pritesh Singh. It runs on volunteers, donated books, and people willing to hand over their keys for a morning.
          </p>
          <div className="flex items-center gap-6 font-bold uppercase tracking-wider text-stone-950">
            <a href="https://instagram.com/mumbaibookies" target="_blank" rel="noreferrer" className="hover:text-[#FF5722]">Instagram</a>
            <a href="#card" className="hover:text-[#FF5722]">Guichet / Pass</a>
            <a href="#places" className="hover:text-[#FF5722]">Salons</a>
          </div>
        </div>
      </footer>

    </div>
  );
}