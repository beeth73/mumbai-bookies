import React, { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import AdminPortal from './components/AdminPortal';
import UnifiedOnboardingModal from './components/UnifiedOnboardingModal';
import DigitalPassportDrawer from './components/DigitalPassportDrawer';
import LibraryCardMachine from './components/LibraryCardMachine';
import { PaperGrain, Shelves, Folio } from './components/BookWorld';
import { ThemeStyles, ThemeToggle } from './components/ThemeEngine';
import { SiteNav, NcpaSection, AboutIntro, SchoolsSection, CitiesSection, RegisterSection } from './components/Sections';
import Lightbox from './components/Lightbox';
import FacadeHeader from './components/FacadeHeader';
import StreetBookstalls, { BookStack, PaperbackRow, SilencePlacard } from './components/StreetBookstalls';
import { ReaderCircle, PavementReaders } from './components/IllustratedReaders';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5001';
const shortName = (n = '') => { const [a, ...r] = n.trim().split(/\s+/); return r.length ? `${a} ${r[r.length - 1][0]}.` : a; };
const IMG = 'https://bookiesindia.org/images/';
const mono = 'font-mono uppercase tracking-widest';
const tag = `text-[10px] ${mono} font-bold text-[#FF5722]`;

const WINDOWS = [["v-parks.jpg", "Window I", "Parks", "Where all of this started. South Bombay green at eight in the morning, while the traffic is still thinking about it."], ["v-libraries.jpg", "Window II", "Old libraries", "Rooms built a century ago for exactly this, and they have been waiting a long time for a morning like it."], ["v-factories.jpg", "Window III", "Factories", "Mill floors that spent decades under noise, handed over to a few thousand people who came to make none."], ["v-beaches.jpg", "Window IV", "Beaches", "Books held open against the wind while the tide goes out, which is harder than it sounds and worth every minute."], ["v-churches.jpg", "Window V", "Churches", "Buildings raised around silence, lending their silence out to a few thousand strangers who came looking for some of their own."], ["v-monuments.jpg", "Window VI", "Heritage monuments", "The landmarks everybody photographs from outside, opened up for a morning where nothing happens at all."]];
const PROTOCOL = [
  ['08:00 SHARP', 'You arrive and the talking stops', 'People come in from Vasai and Dombivli, an hour and a half each way, to sit somewhere quietly with a book.'],
  ['08:00 TO 10:00', 'Two hours', 'Phones face down, spines cracked open, a room full of strangers all travelling somewhere separately.'],
  ['10:00', 'Card stamped, tea poured', 'The silence lifts and the place fills with voices, recommendations changing hands, and the slow discovery of who has been sitting six feet away all morning.'],
  ['ALL WEEK', 'It carries on', 'The groups keep going between sittings, mostly about what people just finished and what they are about to start.'],
];
const STATS = [['145K', 'Followers on Instagram, where every sitting is announced.'], ['1,000+', 'Readers on the Mumbai rolls, up from a single weekly sitting.'], ['7,000+', 'Books collected and passed on to school libraries.', true], ['3 Hubs', 'Cities running their own sittings, with four more opening.']];
const PRESS = [
  ['Mumbai Bookies took the sitting to Tata Garden as an official Mumbai LitFest session', 'Literature Live!, Nov 2025', 'p1.jpg'],
  ['Beach Bookies: the club moved a whole morning of silent reading onto the sand', 'Curly Tales', 'p2.jpg'],
  ['A thousand Mumbai readers and 7,000 books donated on to school libraries', 'Malayala Manorama', 'p3.jpg'],
  ['Why the club exists: reviving the reading habit against a collapsing attention span', 'The CSR Journal', 'p4.jpg'],
];
const MOSAIC = ['m-anchor', ...Array.from({ length: 20 }, (_, i) => `m${String(i + 1).padStart(2, '0')}`)];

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
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [pass, setPass] = useState(null);
  const [isPassportOpen, setIsPassportOpen] = useState(false);
  const [authMode, setAuthMode] = useState('register');
  const [notice, setNotice] = useState(null);

  // Supabase auth state: login, logout, session restore
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setUser(session?.user ?? null));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (event === 'PASSWORD_RECOVERY') { setAuthMode('reset'); setIsAuthOpen(true); }
    });
    return () => subscription.unsubscribe();
  }, []);

  // Load the reader's MongoDB pass whenever the session changes
  useEffect(() => {
    if (!user) { setPass(null); return undefined; }
    let off = false;
    fetch(`${API}/api/passes/me/${user.id}?email=${encodeURIComponent(user.email || '')}`).then(async (r) => {
      if (r.ok) return r.json();
      // Login exists but the pass was never issued (e.g. server was down at sign-up): issue it now from sign-up details
      const m = user.user_metadata || {};
      if (r.status === 404 && m.name) {
        const c = await fetch(`${API}/api/passes/unified`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: m.name, phone: m.phone, email: user.email, supabaseUid: user.id }) });
        return c.ok ? c.json() : null;
      }
      return null;
    }).then((p) => { if (!off && p) setPass(p); }).catch(() => {});
    return () => { off = true; };
  }, [user]);

  // Live ticker from the Dispatch Desk
  useEffect(() => { fetch(`${API}/api/notice`).then((r) => r.json()).then(setNotice).catch(() => {}); }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null); setPass(null); setIsPassportOpen(false);
  };

  if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) return <AdminPortal />;

  return (
    <div data-theme={theme} className="relative min-h-screen overflow-x-clip bg-[#F1E6D2] font-sans text-[#1A1A1E] antialiased selection:bg-[#FF5722] selection:text-white">
      {/* Bulletin ticker + nav */}
      <div className="sticky top-0 z-[70]">
      <div className="relative flex flex-col items-center justify-between gap-2 border-b-2 border-[#2B1A10] bg-[#E6D3A8] px-6 py-2 font-mono text-[11px] tracking-wider text-stone-800 sm:flex-row">
        <div className="hidden flex-wrap items-center gap-2 sm:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5722]" />
          <b className="uppercase text-[#2B1A10]">Official Bulletin</b>
          <span className="text-stone-400">|</span>
          <span>{notice?.live ? `[${notice.tag}] ${notice.message}` : 'NCPA Literature Festival • Saturday 24 & Sunday 25 October • 8 to 10 in the morning'}</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] font-bold uppercase text-[#6B4A30] sm:gap-4">
          <ThemeToggle theme={theme} setTheme={setTheme} />
          <span className="hidden lg:inline">Churchgate • South Bombay</span>
          {/* READER IDENTITY */}
          {user ? (
            <button type="button" onClick={() => setIsPassportOpen(true)} className="border-2 border-[#2B1A10] bg-[#FFF9EC] px-3 py-1.5 font-mono text-xs normal-case tracking-wide text-[#2B1A10] shadow-[2px_2px_0_#17120E] hover:-translate-y-0.5">
              👤 {shortName(pass?.name || user.user_metadata?.name || user.email.split('@')[0])} • {pass?.accessionId || '…'}
            </button>
          ) : (
            <button type="button" onClick={() => { setAuthMode('register'); setIsAuthOpen(true); }} className="keep-orange border-2 border-[#2B1A10] bg-[#FF5722] px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-white shadow-[2px_2px_0_#17120E] transition-transform hover:-translate-y-0.5">Register / Sign In</button>
          )}
        </div>
      </div>

      <SiteNav />
      </div>
      <ThemeStyles />
      <PaperGrain />
      <Lightbox />
      <UnifiedOnboardingModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} onPassIssued={setPass} startMode={authMode} />
      <DigitalPassportDrawer open={isPassportOpen} onClose={() => setIsPassportOpen(false)} pass={pass} user={user} onSignOut={handleSignOut} />
      <FacadeHeader />

      <NcpaSection />

      {/* Upper facade */}
      <section id="places" className="relative border-b-4 border-[#2B1A10] bg-[#EFE2C8] px-6 py-12">
        <Shelves />
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-wrap justify-between gap-2 border-b-2 border-stone-400 pb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-[#8A6342]">
            <span>First floor • The upper reading saloons</span>
            <span className="font-bold text-[#FF5722]">Total silence: 00 dB</span>
            <span>Capacity: 2,000+ readers</span>
          </div>
          <div className="mx-auto mb-10 max-w-3xl space-y-3 text-center">
            <div className={`${tag} tracking-[0.2em]`}>Where we actually sit</div>
            <h2 className="font-serif text-3xl text-[#2B1A10] sm:text-4xl">The city keeps opening its doors</h2>
            <p className="font-serif text-lg font-light leading-relaxed text-[#5A3D26]">There has never been a regular spot and there never will be. Every Sunday we borrow a room the city walks past without looking, or a stretch of sand at low tide, and for two hours it belongs to whoever turned up carrying a book.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
          <p className="mx-auto mt-10 max-w-3xl text-center font-serif text-base font-light leading-relaxed text-[#5A3D26]">Each venue is arranged with whoever holds the keys, one conversation at a time, and most of them have never lent the place out for anything remotely like this. There is no ticket to buy. There is a list, and you get on it by asking.</p>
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
              <b className="text-[#FF5722]">Poster No. 01</b><span>Churchgate • Manifesto</span>
            </div>
            <div className={`mb-2 text-[11px] tracking-[0.2em] text-[#8A6342] ${mono}`}>India’s largest reading club</div>
            <h2 className="mb-6 font-serif text-4xl font-normal leading-[1.02] text-[#2B1A10] sm:text-5xl">
              The revolution <br />will <i>not</i> be spoken. <br />It will be read.
            </h2>
            <p className="dropcap mb-6 font-serif text-lg font-light leading-relaxed text-[#5A3D26]">
              It began with a handful of us on the grass near Churchgate, early enough that the city was still deciding whether to wake up. Now a few thousand people arrive every Sunday, find a place to sit somewhere Bombay usually keeps shut, and read without saying a word for two hours. Books are coming back, and they are coming back like a tide nobody thought to stop.
            </p>
            <div className="flex flex-wrap gap-2 border-t-2 border-stone-200 pt-4 font-mono text-[11px] text-[#8A6342]">
              {['Parks', 'Old libraries', 'Factories', 'Beaches', 'Churches', 'Heritage monuments'].map((s, i) => (
                <React.Fragment key={s}>{i > 0 && '•'}<span>{s}</span></React.Fragment>
              ))}
            </div>
            <Rivets />
          </div>

          <div className="relative border-4 border-[#2B1A10] bg-[#FFF9EC] shadow-[6px_6px_0_#2B1A10] p-3 lg:col-span-6">
            <div className={`mb-3 flex justify-between border-b-2 border-[#2B1A10] px-1 pb-2 text-[10px] text-[#6B4A30] ${mono}`}>
              <b className="text-[#FF5722]">Official documentation</b><span>October 2026</span>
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
            <div className="mb-3 inline-block border-2 border-[#2B1A10] bg-[#FFF9EC] shadow-[4px_4px_0_#2B1A10] px-6 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.25em]">✦ Readers' window • Free entry ✦</div>
            <h3 className="font-serif text-4xl font-normal text-[#2B1A10] sm:text-5xl">The Reader’s Registration Window</h3>
            <p className="mt-2 font-serif text-base text-[#6B4A30]">A physical card, handed over at your first sitting, stamped in ink every morning you turn up.</p>
            <div className="mx-auto mt-4 max-w-2xl space-y-3 font-serif text-base font-light leading-relaxed text-[#5A3D26]">
              <div className={`${tag} tracking-[0.2em]`}>Every Bookie gets one</div>
              <p>The stamps add up to something real. The more of them you collect the more comes back to you, and that card is the only ledger we keep.</p>
              <p>Fill one and you are holding proof of a habit you rebuilt by hand, which is worth considerably more than a streak on a screen.</p>
            </div>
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
          <Heading kicker="A Sunday, hour by hour" title="What actually happens" right="Rules of silence" />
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
        <Shelves />
        <AboutIntro />
        <div className="mx-auto max-w-5xl border-4 border-[#2B1A10] bg-[#FFF9EC] shadow-[6px_6px_0_#2B1A10] p-8 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="border-2 border-[#2B1A10] bg-[#F3E7CC] p-2 lg:col-span-5">
              <img src={IMG + 'team.jpg'} alt="Founders" className="h-auto w-full object-cover" />
              <div className="pt-2 text-center font-mono text-[10px] uppercase text-[#8A6342]">Pritesh Singh • Gargi Sandu • Shantanu Naidu</div>
            </div>
            <div className="space-y-6 lg:col-span-7">
              <div className={`${tag} tracking-[0.2em]`}>The founders</div>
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
            <h2 className="font-serif text-2xl text-[#2B1A10] sm:text-3xl">What a few thousand silent readers look like</h2>
            <div className={`${tag} tracking-[0.25em]`}>The Bookies line</div>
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
      <section id="press" className="relative border-b-4 border-[#2B1A10] bg-[#DCCBA4] px-6 py-20">
        <Shelves />
        <div className="mx-auto max-w-5xl">
          <Heading kicker="How far this has travelled" title="The count so far" />
          <div className="mb-12 grid grid-cols-2 gap-6 border-2 border-[#2B1A10] bg-[#FFF9EC] shadow-[4px_4px_0_#2B1A10] p-6 md:grid-cols-4">
            {STATS.map(([n, l, hot]) => (
              <div key={n}>
                <div className={`font-serif text-4xl font-bold ${hot ? 'keep-orange text-[#FF5722]' : 'text-[#2B1A10]'}`}>{n}</div>
                <div className="mt-1 font-mono text-[11px] text-[#6B4A30]">{l}</div>
              </div>
            ))}
          </div>
          <SchoolsSection />
          <CitiesSection />
          <Heading kicker="Written about" title="The press pile" />
          <div className="divide-y-2 divide-[#2B1A10] border-2 border-[#2B1A10] bg-[#FFF9EC] shadow-[4px_4px_0_#2B1A10]">
            {PRESS.map(([title, outlet, img]) => (
              <div key={img} className="flex flex-col gap-3 p-4 transition-colors hover:bg-stone-50 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="flex items-center gap-4">
                  <div className="h-20 w-28 shrink-0 overflow-hidden border-2 sm:h-28 sm:w-48 border-[#2B1A10] bg-[#F3E7CC]"><img src={IMG + img} alt="Press" className="h-full w-full object-cover" /></div>
                  <h5 className="font-serif text-base font-medium sm:text-xl">{title}</h5>
                </div>
                <span className="shrink-0 font-mono text-[11px] font-bold text-[#FF5722]">{outlet}</span>
              </div>
            ))}
          </div>
        </div>
      <Folio n={20} />
      </section>

      <RegisterSection />
      <StreetBookstalls />

      <footer className="bg-[#C4AE86] px-6 py-12 font-mono text-xs text-stone-800">
        <div className="mx-auto flex max-w-5xl flex-col items-baseline justify-between gap-6 md:flex-row">
          <p className="max-w-md leading-relaxed">Mumbai Bookies was started by Shantanu Naidu with Gargi Sandu and Pritesh Singh. It runs on volunteers, donated books, and people willing to hand over their keys for a morning.</p>
          <div className="flex items-center gap-6 font-bold uppercase tracking-wider text-[#2B1A10]">
            <a href="https://instagram.com/mumbaibookies" target="_blank" rel="noreferrer" className="hover:text-[#FF5722]">Instagram</a>
            <a href="#card" className="hover:text-[#FF5722]">Ticket window / Pass</a>
            <a href="#places" className="hover:text-[#FF5722]">Places</a>
          </div>
        </div>
      </footer>
    </div>
  );
}