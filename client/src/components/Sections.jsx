import React from 'react';

const IMG = 'https://bookiesindia.org/images/';
const NCPA_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSecmOqRBxsRGNPtHeYDbwjpinKNcK-aOykPDRuAp7k4Wm_flQ/viewform';
const JOIN_FORM = 'https://forms.gle/y8THHNYJkiYPkxNk9';
const mono = 'font-mono uppercase tracking-widest';
const sec = 'relative border-b-4 border-[#2B1A10] px-6 py-20';
const card = 'border-2 border-[#2B1A10] bg-[#FFF9EC] shadow-[4px_4px_0_#2B1A10]';
const body = 'font-serif text-lg font-light leading-relaxed text-[#5A3D26]';

const Kicker = ({ children }) => <div className={`mb-2 text-[10px] font-bold tracking-[0.2em] text-[#FF5722] ${mono}`}>{children}</div>;
const H2 = ({ children }) => <h2 className="font-serif text-3xl font-normal text-[#2B1A10] sm:text-4xl">{children}</h2>;
const Cta = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" className={`keep-orange inline-block border-2 border-[#2B1A10] bg-[#FF5722] px-6 py-3 text-xs font-bold text-white shadow-[4px_4px_0_#2B1A10] transition-transform hover:-translate-y-0.5 ${mono}`}>{children} →</a>
);

const NAV = [['NCPA', '#ncpa'], ['Places', '#places'], ['About us', '#about'], ['The morning', '#morning'], ['Library card', '#card'], ['Schools', '#schools'], ['Cities', '#cities']];

/** Site navigation (sits under the sticky bulletin bar). */
export function SiteNav() {
  return (
    <nav aria-label="Sections" className="flex items-center gap-1 overflow-x-auto border-b-2 border-[#2B1A10] bg-[#F6EEDD] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#2B1A10] sm:justify-center">
      <style>{`html{scroll-behavior:smooth}section[id]{scroll-margin-top:6.5rem}`}</style>
      {NAV.map(([t, h]) => <a key={h} href={h} className="shrink-0 px-3 py-1 hover:underline hover:underline-offset-4">{t}</a>)}
      <a href="#join" className="keep-orange ml-2 shrink-0 border-2 border-[#2B1A10] bg-[#FF5722] px-3 py-1 text-white">Register</a>
    </nav>
  );
}

export function NcpaSection() {
  return (
    <section id="ncpa" className={`${sec} bg-[#F6EEDD]`}>
      <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2">
        <div className="space-y-5">
          <Kicker>October 2026</Kicker>
          <H2>Two sittings at the NCPA Literature Festival</H2>
          <p className={body}>For one weekend in October we take the silence to Nariman Point. Two mornings, back to back, inside a building that normally fills with orchestras and applause and is about to get neither.</p>
          <p className={body}>This is the rare sitting where you know the address before you arrive. Register anyway. The room has a number on it and we have to stop somewhere.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {[['Day one', 'Saturday 24 October'], ['Day two', 'Sunday 25 October']].map(([d, t]) => (
              <div key={d} className={`${card} p-4`}><div className={`text-[10px] font-bold text-[#FF5722] ${mono}`}>{d}</div><div className="font-serif text-xl font-medium">{t}</div></div>
            ))}
          </div>
          <p className="font-mono text-xs text-[#6B4A30]">Pick one morning when you register. The group link for that day comes with it.</p>
          <Cta href={NCPA_FORM}>Register for NCPA</Cta>
        </div>
        <figure className={`${card} p-3`}>
          <div className="overflow-hidden border-2 border-[#2B1A10]"><img src={IMG + 'ncpa.jpg'} alt="Mumbai Bookies at the LitLive sign outside the Tata Theatre, NCPA" className="h-auto w-full object-cover" /></div>
          <figcaption className="pt-2 text-center font-mono text-[10px] uppercase text-[#8A6342]">Tata Theatre • NCPA • Nariman Point</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function AboutIntro() {
  return (
    <div className="mx-auto mb-12 max-w-3xl space-y-4 text-center">
      <Kicker>About us</Kicker>
      <H2>A reading club with the talking taken out</H2>
      <p className={body}>Nothing is assigned and nothing gets checked. You bring the book you are already halfway through, you find a spot on the floor or the grass or the steps, and for two hours the loudest thing in the room is paper.</p>
      <p className={body}>We started on 1 September 2024 with one sitting in one park. It costs nothing and it is open to anybody who genuinely wants to read. Whatever conversation happens will happen afterwards, over tea, and only if you feel like staying.</p>
      <div className={`pt-2 text-[10px] font-bold text-[#6B4A30] ${mono}`}>The team</div>
    </div>
  );
}

const DRIVE = [
  ['c1', 'Library Building Drive, collection morning', 'A tower of donated books at a Library Building Drive'],
  ['c2', 'Sorting the crates before they travel', 'Crates of donated books sorted in the park'],
  ['c3', 'Boxes leaving for the schools', 'Volunteers carrying a Library Building Drive box'],
  ['c4', 'School children choosing from the pile', 'School children reading around piles of donated books'],
  ['c5', 'First pick of the new arrivals', 'School girls picking books from a crate'],
  ['c6', 'Reading with the youngest ones', 'A volunteer reading with a young child'],
  ['c7', 'Handing the shelves over', 'A volunteer handing books to a school boy'],
  ['c8', 'A classroom shelf, newly filled', 'Two school children at a newly built classroom bookshelf'],
];

export function SchoolsSection() {
  return (
    <div id="schools" className="mb-16 scroll-mt-28">
      <Kicker>What happens to the books</Kicker>
      <H2>The books do not stay with us</H2>
      <p className={`${body} mt-4 max-w-3xl`}>Every drive fills crates that leave the park on the same morning they arrive. They go into classrooms across Mumbai, carried and sorted by the same people who spend their Sunday mornings reading in silence, and they stay on those shelves long after we have gone.</p>
      <p className={`${body} mb-8 mt-3 max-w-3xl`}>Seven thousand books have moved that way so far, and the drives are still running.</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {DRIVE.map(([f, cap, alt]) => (
          <figure key={f} className={`${card} p-1.5`}>
            <img src={`${IMG}${f}.jpg`} alt={alt} loading="lazy" className="h-40 w-full border border-[#2B1A10] object-cover sm:h-48" />
            <figcaption className="p-2 font-serif text-sm leading-snug text-[#5A3D26]">{cap}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

const CITIES = [
  { n: 'Mumbai', note: 'Where it started', ig: 'https://instagram.com/mumbaibookies', form: JOIN_FORM },
  { n: 'Pune', ig: 'https://www.instagram.com/pune_bookies/', form: 'https://docs.google.com/forms/d/e/1FAIpQLSdCSEDewSfQ-lw6OsNxyvnL-JxgR0Fa3y9LRQbDnFa8O50Q8A/viewform' },
  { n: 'Bengaluru', ig: 'https://www.instagram.com/bengaluru_bookies/', form: 'https://docs.google.com/forms/d/e/1FAIpQLSfDpIaWIDQLhz2TtGKf82qCPbkasfo82uLFMhD9PndkLhZpUA/viewform' },
];

export function CitiesSection() {
  const link = `text-[11px] font-bold underline underline-offset-2 ${mono}`;
  return (
    <div id="cities" className="mb-16 scroll-mt-28">
      <Kicker>Elsewhere</Kicker>
      <H2>Bookies in other cities</H2>
      <p className={`${body} mb-8 mt-4 max-w-3xl`}>The format travelled on its own. Same two hours, same silence, their own rooms and their own lists, each city running its own account.</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {CITIES.map((c) => (
          <div key={c.n} className={`${card} p-5`}>
            <h4 className="font-serif text-2xl font-medium">{c.n}</h4>
            {c.note && <div className="font-mono text-[11px] text-[#6B4A30]">{c.note}</div>}
            <div className="mt-4 flex flex-col items-start gap-2">
              <a href={c.ig} target="_blank" rel="noreferrer" className={`${link} text-[#FF5722]`}>Follow for sittings</a>
              <a href={c.form} target="_blank" rel="noreferrer" className={`${link} text-[#2B1A10]`}>Register in {c.n} →</a>
            </div>
          </div>
        ))}
      </div>
      <div className={`mb-3 mt-8 text-[10px] font-bold text-[#6B4A30] ${mono}`}>Opening next</div>
      <div className="grid gap-4 sm:grid-cols-3">
        {['Chennai', 'Kolkata', 'Hyderabad'].map((c) => (
          <div key={c} className={`${card} border-dashed p-5`}>
            <h4 className="font-serif text-2xl font-medium">{c}</h4>
            <div className={`mt-3 text-[11px] font-bold text-[#8A6342] ${mono}`}>Coming soon</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RegisterSection() {
  return (
    <section id="join" className={`${sec} bg-[#EFE2C8] text-center`}>
      <div className="mx-auto max-w-3xl space-y-5">
        <Kicker>Coming along</Kicker>
        <H2>Come once, and the door stays open</H2>
        <p className={body}>One form, five minutes, and you never fill it in again. From then on the venue and the time reach you before every sitting. We keep the location off the internet because that is the condition most of these places set, and it is the reason they keep saying yes.</p>
        <p className={body}>There is no fee and nothing owed if you never come back. Come once and find out what two silent hours do to you. Your card will be waiting when you arrive.</p>
        <div className={`${card} mx-auto max-w-md p-5`}>
          <div className={`text-[10px] font-bold text-[#FF5722] ${mono}`}>The standing invitation</div>
          <p className="my-2 font-serif text-lg">From then on you are on the list for every door we open.</p>
          <Cta href={JOIN_FORM}>Register once</Cta>
        </div>
      </div>
    </section>
  );
}