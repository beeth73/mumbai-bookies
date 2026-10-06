import React, { useState } from 'react';
import LibraryCardMachine from './components/LibraryCardMachine';
import { PaperGrain, Shelves, Folio } from './components/BookWorld';
import { ThemeStyles, ThemeToggle } from './components/ThemeEngine';
import Lightbox from './components/Lightbox';
import FacadeHeader from './components/FacadeHeader';
import StreetBookstalls, { BookStack, PaperbackRow, SilencePlacard } from './components/StreetBookstalls';
import { ReaderCircle, PavementReaders } from './components/IllustratedReaders';

const IMG = 'https://bookiesindia.org/images/';
const mono = 'font-mono uppercase tracking-widest';
const tag = `text-[10px] ${mono} font-bold text-[#FF5722]`;

const WINDOWS = [
  ['v-monuments.jpg', 'Fenêtre I', 'Town Hall Colonnade', 'Neoclassical stone steps at dawn'],
  ['v-libraries.jpg', 'Fenêtre II', 'David Sassoon Hall', 'Teakwood rafters & brass reading lamps'],
  ['v-beaches.jpg', 'Fenêtre III', 'The Arabian Sea Shore', 'Reading open against the morning tide'],
];
const PROTOCOL = [
  ['08:00 SHARP', 'You arrive and the talking stops', 'People come in from Vasai and Dombivli, an hour and a half each way, to sit somewhere quietly with a book.'],
  ['08:00 TO 10:00', 'Two hours', 'Phones face down, spines cracked open, a room full of strangers all travelling somewhere separately.'],
  ['10:00', 'Card stamped, tea poured', 'The silence lifts and the place fills with voices, recommendations changing hands, and the slow discovery of who has been sitting six feet away all morning.'],
  ['ALL WEEK', 'It carries on', 'The groups keep going between sittings, mostly about what people just finished and what they are about to start.'],
];
const STATS = [['145K', 'Instagram Followers'], ['1,000+', 'Readers on Mumbai Rolls'], ['7,000+', 'Books to School Libraries', true], ['3 Hubs', 'Mumbai • Pune • Bengaluru']];
const PRESS = [
  ['Mumbai Bookies took the sitting to Tata Garden as an official Mumbai LitFest session', 'Literature Live!, Nov 2025', 'p1.jpg'],
  ['Beach Bookies: the club moved a whole morning of silent reading onto the sand', 'Curly Tales', 'p2.jpg'],
  ['A thousand Mumbai readers and 7,000 books donated on to school libraries', 'Malayala Manorama', 'p3.jpg'],
  ['Why the club exists: reviving the reading habit against a collapsing attention span', 'The CSR Journal', 'p4.jpg'],
];
const MOSAIC = ['m-anchor', ...Array.from({ length: 15 }, (_, i) => `m${String(i + 1).padStart(2, '0')}`)];

const Rivets = ({ s = 'w-1.5 h-1.5', o = '1.5' }) =>
  ['top-1.5 left-1.5', 'top-1.5 right-1.5', 'bottom-1.5 left-1.5', 'bottom-1.5 right-1.5'].map((p) => (
    <span key={p} className={`absolute ${p} ${s} rounded-full bg-stone-900`} aria-hidden="true" />
  ));

const Heading = ({ kicker, title, right }) => (
  <div className="mb-10 flex items-baseline justify-between border-b-2 border-[#2B1A10] pb-4">
    <div>
      <div className={`${tag} mb-1 tracking-[0.2em]`}>{kicker}</div>
      <h3 className="font-serif text-3xl font-normal text-[#2B1A10] sm:text-4xl">{title}</h3>
    </div>
    {right && <span className={`hidden text-xs text-[#8A6342] sm:inline ${mono}`}>{right}</span>}
  </div>
);

export default function App() {
  const [theme, setTheme] = useState('bw');
  return (
    <div data-theme={theme} className="relative min-h-screen overflow-x-clip bg-[#F1E6D2] font-sans text-[#1A1A1E] antialiased selection:bg-[#FF5722] selection:text-white">
      {/* Bulletin ticker */}
      <div className="sticky top-0 z-[70] flex flex-col items-center justify-between gap-2 border-b-2 border-[#2B1A10] bg-[#E6D3A8] px-6 py-2 font-mono text-[11px] tracking-wider text-stone-800 sm:flex-row">
        <div className="hidden flex-wrap items-center gap-2 sm:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5722]" />
          <b className="uppercase text-[#2B1A10]">Gazette Officielle</b>
          <span className="text-stone-400">|</span>
          <span>NCPA Literature Festival • Saturday 24 & Sunday 25 October • 08:00 AM</span>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-bold uppercase text-[#6B4A30]">
          <ThemeToggle theme={theme} setTheme={setTheme} />
          <span className="hidden lg:inline">Churchgate • South Bombay</span>
          <a href="#card" className="text-[#FF5722] underline underline-offset-2">Guichet Ouvert →</a>
        </div>
      </div>

      <ThemeStyles />
      <PaperGrain />
      <Lightbox />
      <FacadeHeader />

      {/* Upper facade */}
      <section className="relative border-b-4 border-[#2B1A10] bg-[#EFE2C8] px-6 py-12">
        <Shelves />
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-wrap justify-between gap-2 border-b-2 border-stone-400 pb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-[#8A6342]">
            <span>Premier étage • The upper reading saloons</span>
            <span className="font-bold text-[#FF5722]">Silence total: 00 dB</span>
            <span>Capacity: 2,000+ readers</span>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {WINDOWS.map(([f, k, t, d]) => (
              <figure key={f} className="border-2 border-[#2B1A10] bg-[#FFF9EC] shadow-[4px_4px_0_#2B1A10] p-2">
                <div className="h-64 overflow-hidden rounded-t-[70px] border-2 border-[#2B1A10] bg-[#F3E7CC]">
                  <img src={IMG + f} alt={t} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                </div>
                <figcaption className="px-1 pt-3 text-center">
                  <div className={tag}>{k}</div>
                  <div className="font-serif text-lg font-medium">{t}</div>
                  <div className="font-mono text-[11px] text-[#8A6342]">{d}</div>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 flex justify-around border-y-2 border-[#2B1A10] py-1.5 opacity-80" aria-hidden="true">
            {Array.from({ length: 16 }).map((_, i) => <span key={i} className="font-serif text-xs">✦</span>)}
          </div>
        </div>
      <Folio n={8} />
      </section>

      {/* Street level: poster cases */}
      <section className="relative border-b-4 border-[#2B1A10] bg-[#F6EEDD] px-6 pt-16">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="relative border-4 border-[#2B1A10] bg-[#FFF9EC] shadow-[6px_6px_0_#2B1A10] p-6 lg:col-span-6">
            <div className={`mb-6 flex justify-between border-b-2 border-[#2B1A10] pb-3 text-[10px] text-[#6B4A30] ${mono}`}>
              <b className="text-[#FF5722]">Affiche No. 01</b><span>Churchgate • Manifeste</span>
            </div>
            <div className={`mb-2 text-[11px] tracking-[0.2em] text-[#8A6342] ${mono}`}>India’s largest reading club</div>
            <h2 className="mb-6 font-serif text-4xl font-normal leading-[1.02] text-[#2B1A10] sm:text-5xl">
              The revolution <br />will <i>not</i> be spoken. <br />It will be read.
            </h2>
            <p className="dropcap mb-6 font-serif text-lg font-light leading-relaxed text-[#5A3D26]">
              It began with a handful of us on the grass near Churchgate, early enough that the city was still deciding whether to wake up. Now a few thousand people arrive every Sunday, find a place to sit somewhere Bombay usually keeps shut, and read without saying a word for two hours.
            </p>
            <div className="flex flex-wrap gap-2 border-t-2 border-stone-200 pt-4 font-mono text-[11px] text-[#8A6342]">
              {['Parks', 'Libraries', 'Factories', 'Beaches', 'Churches', 'Monuments'].map((s, i) => (
                <React.Fragment key={s}>{i > 0 && '•'}<span>{s}</span></React.Fragment>
              ))}
            </div>
            <Rivets />
          </div>

          <div className="relative border-4 border-[#2B1A10] bg-[#FFF9EC] shadow-[6px_6px_0_#2B1A10] p-3 lg:col-span-6">
            <div className={`mb-3 flex justify-between border-b-2 border-[#2B1A10] px-1 pb-2 text-[10px] text-[#6B4A30] ${mono}`}>
              <b className="text-[#FF5722]">Documentation officielle</b><span>Octobre 2026</span>
            </div>
            <div className="overflow-hidden border-2 border-[#2B1A10]">
              <img src={IMG + 'hero.jpg'} alt="Hundreds of readers" className="h-auto w-full object-cover" />
            </div>
            <div className="flex justify-between gap-2 p-3 font-mono text-[11px] text-[#6B4A30]">
              <b className="text-[#2B1A10]">COOPERAGE BANDSTAND SANCTUARY</b>
              <span className="text-[#FF5722]">2,000+ READERS IN SILENCE</span>
            </div>
          </div>
        </div>
        {/* Readers on the pavement at the base of the poster cases */}
        <div className="mx-auto mt-6 max-w-5xl"><PavementReaders /></div>
        <PaperbackRow />
      <Folio n={10} />
      </section>

      {/* Ticket booth */}
      <section id="card" className="relative border-b-4 border-[#2B1A10] bg-[#E6D5B3] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <div className="mb-3 inline-block border-2 border-[#2B1A10] bg-[#FFF9EC] shadow-[4px_4px_0_#2B1A10] px-6 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.25em]">✦ Guichet des lecteurs • Entrée libre ✦</div>
            <h3 className="font-serif text-4xl font-normal text-[#2B1A10] sm:text-5xl">The Reader’s Registration Window</h3>
            <p className="mt-2 font-serif text-base text-[#6B4A30]">A physical card, handed over at your first sitting, stamped in ink every morning you turn up.</p>
          </div>
          <div className="relative flex items-end gap-2">
            <div className="hidden w-24 shrink-0 md:block"><BookStack chai className="w-24" /></div>
            <div className="relative flex-1 border-4 border-[#2B1A10] bg-[#F6EEDD] p-6 shadow-sm sm:p-10">
              <LibraryCardMachine />
              <Rivets s="w-2 h-2" />
            </div>
            <div className="hidden w-24 shrink-0 md:block"><BookStack className="w-24" /></div>
          </div>
        </div>
      <Folio n={12} />
      </section>

      {/* Sunday protocol */}
      <section id="morning" className="relative border-b-4 border-[#2B1A10] bg-[#F6EEDD] px-6 py-20">
        <Shelves />
        <div className="mx-auto max-w-5xl">
          <Heading kicker="Horaire de la matinée" title="A Sunday, hour by hour" right="Règlement de silence" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {PROTOCOL.map(([time, title, body]) => (
              <div key={time} className="border-2 border-[#2B1A10] bg-[#FFF9EC] shadow-[4px_4px_0_#2B1A10] p-6">
                <div className="mb-1 font-mono text-xs font-bold text-[#FF5722]">{time}</div>
                <h4 className="mb-2 font-serif text-2xl font-medium">{title}</h4>
                <p className="font-serif font-light leading-relaxed text-[#6B4A30]">{body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center"><ReaderCircle /><div className="mt-4"><SilencePlacard /></div></div>
        </div>
      <Folio n={14} />
      </section>

      {/* Founders */}
      <section id="about" className="relative border-b-4 border-[#2B1A10] bg-[#EFE1C6] px-6 py-20">
        <div className="mx-auto max-w-5xl border-4 border-[#2B1A10] bg-[#FFF9EC] shadow-[6px_6px_0_#2B1A10] p-8 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="border-2 border-[#2B1A10] bg-[#F3E7CC] p-2 lg:col-span-5">
              <img src={IMG + 'team.jpg'} alt="Founders" className="h-auto w-full object-cover" />
              <div className="pt-2 text-center font-mono text-[10px] uppercase text-[#8A6342]">Pritesh Singh • Gargi Sandu • Shantanu Naidu</div>
            </div>
            <div className="space-y-6 lg:col-span-7">
              <div className={`${tag} tracking-[0.2em]`}>Les fondateurs</div>
              <h3 className="font-serif text-3xl font-normal text-[#2B1A10] sm:text-4xl">Three people started Mumbai Bookies on 1 September 2024.</h3>
              <p className="font-serif text-lg font-light leading-relaxed text-[#5A3D26]">With a single sitting in a park and no particular expectation of what would follow. It has not stopped since. It runs on volunteers, donated books, and people willing to hand over their keys for a morning.</p>
              <div className="flex flex-wrap gap-6 border-t-2 border-stone-200 pt-4 font-serif text-xl font-medium">
                <span>Shantanu Naidu</span><span className="text-[#FF5722]">•</span><span>Gargi Sandu</span><span className="text-[#FF5722]">•</span><span>Pritesh Singh</span>
              </div>
            </div>
          </div>
        </div>
      <Folio n={16} />
      </section>

      {/* Mosaic */}
      <section className="relative border-b-4 border-[#2B1A10] bg-[#F6EEDD] px-6 py-20">
        <Shelves />
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-16 max-w-3xl space-y-3 text-center">
            <div className={`${tag} tracking-[0.25em]`}>La ligne des lecteurs</div>
            <blockquote className="font-serif text-4xl font-normal italic leading-tight tracking-tight text-[#2B1A10] sm:text-5xl">“Bombay is reading again, and it is doing it without saying a word.”</blockquote>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {MOSAIC.map((f) => (
              <div key={f} className="border-2 border-[#2B1A10] bg-[#FFF9EC] shadow-[4px_4px_0_#2B1A10] p-1 transition-colors hover:border-[#FF5722]">
                <img src={`${IMG}${f}.jpg`} alt="Reader" loading="lazy" className="h-44 w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      <Folio n={18} />
      </section>

      {/* Press & stats on the pavement */}
      <section id="places" className="relative border-b-4 border-[#2B1A10] bg-[#DCCBA4] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <Heading kicker="Les journaux sur le trottoir" title="The Press Pile & The 7,000 Book Drive" right="Cobblestone archives" />
          <div className="mb-12 grid grid-cols-2 gap-6 border-2 border-[#2B1A10] bg-[#FFF9EC] shadow-[4px_4px_0_#2B1A10] p-6 md:grid-cols-4">
            {STATS.map(([n, l, hot]) => (
              <div key={n}>
                <div className={`font-serif text-4xl font-bold ${hot ? 'keep-orange text-[#FF5722]' : 'text-[#2B1A10]'}`}>{n}</div>
                <div className="mt-1 font-mono text-[11px] text-[#6B4A30]">{l}</div>
              </div>
            ))}
          </div>
          <div className="divide-y-2 divide-[#2B1A10] border-2 border-[#2B1A10] bg-[#FFF9EC] shadow-[4px_4px_0_#2B1A10]">
            {PRESS.map(([title, outlet, img]) => (
              <div key={img} className="flex flex-col gap-2 p-4 transition-colors hover:bg-stone-50 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-14 shrink-0 overflow-hidden border-2 border-[#2B1A10] bg-[#F3E7CC]"><img src={IMG + img} alt="Press" className="h-full w-full object-cover" /></div>
                  <h5 className="font-serif text-base font-medium sm:text-lg">{title}</h5>
                </div>
                <span className="shrink-0 font-mono text-[11px] font-bold text-[#FF5722]">{outlet}</span>
              </div>
            ))}
          </div>
        </div>
      <Folio n={20} />
      </section>

      <StreetBookstalls />

      <footer className="bg-[#C4AE86] px-6 py-12 font-mono text-xs text-stone-800">
        <div className="mx-auto flex max-w-5xl flex-col items-baseline justify-between gap-6 md:flex-row">
          <p className="max-w-md leading-relaxed">Mumbai Bookies was started by Shantanu Naidu with Gargi Sandu and Pritesh Singh. It runs on volunteers, donated books, and people willing to hand over their keys for a morning.</p>
          <div className="flex items-center gap-6 font-bold uppercase tracking-wider text-[#2B1A10]">
            <a href="https://instagram.com/mumbaibookies" target="_blank" rel="noreferrer" className="hover:text-[#FF5722]">Instagram</a>
            <a href="#card" className="hover:text-[#FF5722]">Guichet / Pass</a>
            <a href="#places" className="hover:text-[#FF5722]">Salons</a>
          </div>
        </div>
      </footer>
    </div>
  );
}