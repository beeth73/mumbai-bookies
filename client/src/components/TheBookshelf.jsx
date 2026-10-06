import React, { useState } from 'react';
import { Bookmark, Star, Search, Sparkles, X, Check, BookOpen } from 'lucide-react';

const INITIAL_BOOKS = [
  {
    id: 1,
    title: "Maximum City: Bombay Lost and Found",
    author: "Suketu Mehta",
    year: "2004",
    score: 9.6,
    category: "Bombay Lore",
    sanctuary: "Cooperage Bandstand",
    readersCount: 142,
    quote: "The definitive biography of Bombay’s sleepless contradictions.",
    spineColor: "#1A1A1E",
    isEssential: false,
    height: 72,
    width: 13,
  },
  {
    id: 2,
    title: "The Blue Lotus",
    author: "Hergé",
    year: "1936",
    score: 9.8,
    category: "Graphic Novels",
    sanctuary: "Asiatic Steps",
    readersCount: 88,
    quote: "Pure Ligne claire mastery. Read under the morning shadows of Town Hall.",
    spineColor: "#FF5722", // The Signature Orange Spine (Image 3)
    isEssential: true,
    height: 78,
    width: 14,
  },
  {
    id: 3,
    title: "The Shadow Lines",
    author: "Amitav Ghosh",
    year: "1988",
    score: 9.3,
    category: "Literary Fiction",
    sanctuary: "David Sassoon Library",
    readersCount: 96,
    quote: "A novel about borders drawn on paper and erased by memory.",
    spineColor: "#2D2A26",
    isEssential: false,
    height: 68,
    width: 12,
  },
  {
    id: 4,
    title: "A Fine Balance",
    author: "Rohinton Mistry",
    year: "1995",
    score: 9.7,
    category: "Bombay Lore",
    sanctuary: "Cooperage Bandstand",
    readersCount: 110,
    quote: "Four strangers in a nameless city by the sea finding dignity together.",
    spineColor: "#22252A",
    isEssential: false,
    height: 76,
    width: 15,
  },
  {
    id: 5,
    title: "I Came Upon a Lighthouse",
    author: "Shantanu Naidu",
    year: "2021",
    score: 9.5,
    category: "Memoir",
    sanctuary: "Cooperage Bandstand",
    readersCount: 230,
    quote: "A quiet, gentle portrait of mentorship and an extraordinary friendship.",
    spineColor: "#322A24",
    isEssential: false,
    height: 66,
    width: 12,
  },
  {
    id: 6,
    title: "The Sea and Summer",
    author: "George Turner",
    year: "1987",
    score: 8.9,
    category: "Speculative",
    sanctuary: "Juhu Beach",
    readersCount: 42,
    quote: "Read against the low tide wind as the sunrise hits the Arabian Sea.",
    spineColor: "#2B303A",
    isEssential: false,
    height: 70,
    width: 13,
  },
  {
    id: 7,
    title: "Em and the Big Hoom",
    author: "Jerry Pinto",
    year: "2012",
    score: 9.4,
    category: "Bombay Lore",
    sanctuary: "Asiatic Steps",
    readersCount: 125,
    quote: "A Mahim flat filled with love, cigarettes, and quiet heartbreak.",
    spineColor: "#FF5722", // Another glowing orange volume
    isEssential: true,
    height: 65,
    width: 11,
  },
  {
    id: 8,
    title: "The Old Man and the Sea",
    author: "Ernest Hemingway",
    year: "1952",
    score: 9.1,
    category: "One-Sitting Finish",
    sanctuary: "Juhu Beach",
    readersCount: 75,
    quote: "A ninety-minute finish between 8:00 and 9:30 AM before the chai arrives.",
    spineColor: "#23262B",
    isEssential: false,
    height: 62,
    width: 10,
  },
  {
    id: 9,
    title: "Persepolis",
    author: "Marjane Satrapi",
    year: "2000",
    score: 9.5,
    category: "Graphic Novels",
    sanctuary: "Cooperage Bandstand",
    readersCount: 89,
    quote: "Monochrome panel storytelling at its most humane and rebellious.",
    spineColor: "#18181B",
    isEssential: false,
    height: 74,
    width: 13,
  },
  {
    id: 10,
    title: "City of Djinns",
    author: "William Dalrymple",
    year: "1993",
    score: 9.2,
    category: "Travel & History",
    sanctuary: "David Sassoon Library",
    readersCount: 64,
    quote: "Unearthing century-old layers while sitting inside a century-old reading hall.",
    spineColor: "#332B25",
    isEssential: false,
    height: 70,
    width: 13,
  },
  {
    id: 11,
    title: "Midnight's Children",
    author: "Salman Rushdie",
    year: "1981",
    score: 9.3,
    category: "Bombay Lore",
    sanctuary: "Cooperage Bandstand",
    readersCount: 98,
    quote: "Born at the stroke of midnight, read at the quiet stroke of 8:00 AM.",
    spineColor: "#25282A",
    isEssential: false,
    height: 77,
    width: 16,
  },
  {
    id: 12,
    title: "Metamorphosis",
    author: "Franz Kafka",
    year: "1915",
    score: 9.0,
    category: "One-Sitting Finish",
    sanctuary: "Asiatic Steps",
    readersCount: 112,
    quote: "Finished in a single sitting on the stone steps before 09:30 AM.",
    spineColor: "#1F2327",
    isEssential: false,
    height: 60,
    width: 10,
  }
];

export default function TheBookshelf() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBook, setActiveBook] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  const categories = ['All', 'Bombay Lore', 'Graphic Novels', 'One-Sitting Finish', 'Literary Fiction'];

  const filteredBooks = INITIAL_BOOKS.filter((b) => {
    const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
    const matchesSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleWishlist = (bookId) => {
    if (wishlist.includes(bookId)) {
      setWishlist(wishlist.filter((id) => id !== bookId));
    } else {
      setWishlist([...wishlist, bookId]);
    }
  };

  return (
    <section id="bookshelf" className="py-24 px-6 bg-[#EFE6D4] border-b-4 border-stone-900 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* WARM READING LAMP OVERHEAD (Moodboard 1 & 4) */}
        <div className="flex justify-center mb-4">
          <div className="flex flex-col items-center select-none pointer-events-none">
            {/* Lamp Cord */}
            <div className="w-0.5 h-12 bg-stone-900" />
            {/* Brass Lamp Shade */}
            <div className="w-32 h-6 bg-[#C29B38] border-2 border-stone-900 rounded-t-xl relative flex justify-center items-center shadow-xs">
              <span className="text-[8px] font-mono tracking-widest uppercase text-stone-900 font-bold">SILENCE PLEASE</span>
            </div>
            {/* Warm Light Glow Cone */}
            <div className="w-72 h-10 bg-gradient-to-b from-[#F59E0B]/20 to-transparent blur-xs" />
          </div>
        </div>

        {/* SECTION HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#FF5722] font-bold mb-2">
            LE GRAND RAYONNAGE • COMMUNITY INDEX
          </div>
          <h3 className="font-serif text-5xl sm:text-6xl font-normal text-stone-950 mb-3">
            The Great Bombay Bookshelf
          </h3>
          <p className="font-serif text-stone-700 text-lg font-light leading-relaxed">
            The volumes finished across the grass of Cooperage and the steps of Asiatic. Click any spine to pull it from the rack.
          </p>
        </div>

        {/* SEARCH & CATEGORY CONTROLS */}
        <div className="border-2 border-stone-900 bg-white p-4 shadow-xs mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Categories */}
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 border transition-all cursor-pointer ${
                  selectedCategory === cat 
                    ? 'border-stone-900 bg-stone-950 text-white font-bold' 
                    : 'border-stone-300 bg-stone-50 text-stone-700 hover:border-stone-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-stone-400" />
            <input 
              type="text"
              placeholder="Search volumes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FAF7F0] border border-stone-300 pl-9 pr-3 py-1.5 text-xs font-mono text-stone-900 focus:outline-none focus:border-[#FF5722]"
            />
          </div>

        </div>

        {/* =========================================================================
            THE MULTI-TIER PHYSICAL BOOKSHELF (Inspired by Images 3 & 4)
            ========================================================================= */}
        <div className="border-4 border-stone-900 bg-[#241F1A] p-6 sm:p-10 shadow-md relative">
          
          {/* Fairy Lights string running across the top shelf (Image 4) */}
          <div className="flex justify-between items-center px-4 mb-4 select-none opacity-80">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FBBF24] shadow-[0_0_8px_#FBBF24] animate-pulse" />
                <div className="w-px h-2 bg-stone-700" />
              </div>
            ))}
          </div>

          {/* SHELF 01: THE ACTIVE ROW OF SPINES */}
          <div className="relative pt-6">
            
            {/* The Books Array */}
            <div className="flex items-end justify-center flex-wrap sm:flex-nowrap gap-1.5 px-4 min-h-[170px] overflow-x-auto pb-1">
              {filteredBooks.map((book) => {
                const isOrange = book.isEssential;
                const isWishlisted = wishlist.includes(book.id);

                return (
                  <button
                    key={book.id}
                    onClick={() => setActiveBook(book)}
                    style={{
                      height: `${book.height * 2.1}px`,
                      width: `${book.width * 3.4}px`,
                      backgroundColor: book.spineColor,
                    }}
                    className={`relative border-2 border-stone-950 rounded-t-sm flex flex-col justify-between items-center py-2 px-1 text-center transition-all duration-200 cursor-pointer group hover:-translate-y-3.5 hover:shadow-lg hover:z-20 ${
                      isOrange 
                        ? 'border-[#FF5722] shadow-[0_0_12px_rgba(255,87,34,0.4)]' 
                        : 'border-stone-900'
                    }`}
                    title={`${book.title} — ${book.author}`}
                  >
                    {/* Top Spine Emboss */}
                    <div className="w-full flex justify-center">
                      <div className={`w-3 h-0.5 ${isOrange ? 'bg-white' : 'bg-stone-500/60'}`} />
                    </div>

                    {/* Vertical Book Title (Rotated spine lettering) */}
                    <span 
                      className={`font-serif text-[11px] leading-tight font-medium tracking-tight line-clamp-2 select-none writing-vertical-lr ${
                        isOrange ? 'text-white font-bold' : 'text-stone-200 group-hover:text-white'
                      }`}
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {book.title}
                    </span>

                    {/* Bottom Ribbon / Star Marker */}
                    <div className="w-full flex flex-col items-center gap-0.5">
                      <span className={`text-[9px] font-mono font-bold ${isOrange ? 'text-white' : 'text-[#FF5722]'}`}>
                        ★ {book.score}
                      </span>
                      <div className={`w-4 h-0.5 ${isOrange ? 'bg-white' : 'bg-stone-600'}`} />
                    </div>

                    {/* Wishlist Ribbon Flag if saved */}
                    {isWishlisted && (
                      <div className="absolute -top-2 right-1 w-2 h-3 bg-[#FF5722] rounded-b-xs shadow-xs" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* THE HEAVY OAK SHELF PLANK */}
            <div className="h-5 bg-[#5D4037] border-t-2 border-b-4 border-stone-950 shadow-inner flex items-center justify-between px-6">
              <span className="text-[9px] font-mono text-[#D7CCC8]/80 uppercase tracking-widest">
                RAYON NO. 01 • LITTÉRATURE DU MATIN
              </span>
              <span className="text-[9px] font-mono text-[#D7CCC8]/60 uppercase">
                {filteredBooks.length} VOLUMES CATALOGUÉS
              </span>
            </div>

            {/* Shelf Bracket Shadow */}
            <div className="h-2 bg-black/60 shadow-lg" />

          </div>

        </div>

      </div>

      {/* =========================================================================
          THE PULLED VOLUME DOSSIER (MODAL WHEN A BOOK IS CLICKED)
          ========================================================================= */}
      {activeBook && (
        <div className="fixed inset-0 bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="relative border-4 border-stone-900 bg-[#FAF7F0] max-w-lg w-full p-8 shadow-2xl">
            
            {/* Close Button */}
            <button 
              onClick={() => setActiveBook(null)}
              className="absolute top-4 right-4 text-stone-600 hover:text-stone-950 cursor-pointer p-1"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Bookplate Header */}
            <div className="border-b-2 border-stone-900 pb-4 mb-6">
              <div className="flex justify-between items-baseline text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-1">
                <span>FICHE DE LECTURE • {activeBook.category}</span>
                <span className="text-[#FF5722] font-bold">★ {activeBook.score} / 10.0</span>
              </div>
              <h4 className="font-serif text-3xl font-bold text-stone-950 leading-tight">
                {activeBook.title}
              </h4>
              <p className="font-serif italic text-base text-stone-700 mt-1">
                by {activeBook.author} ({activeBook.year})
              </p>
            </div>

            {/* Community Dispatch Quote */}
            <div className="border-l-4 border-[#FF5722] pl-4 py-1 mb-6 bg-stone-100/60 text-stone-800 font-serif italic text-lg leading-snug">
              “{activeBook.quote}”
            </div>

            {/* Logged Sanctuary Data */}
            <div className="space-y-2 text-xs font-mono text-stone-600 border-t border-b border-stone-300 py-3 mb-6">
              <div className="flex justify-between">
                <span className="text-stone-400">FAVORITE SANCTUARY</span>
                <span className="font-bold text-stone-900">{activeBook.sanctuary}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">COMMUNITY READERS</span>
                <span className="font-bold text-stone-900">{activeBook.readersCount} Bookies verified</span>
              </div>
            </div>

            {/* Wishlist Button */}
            <div className="flex gap-3">
              <button
                onClick={() => toggleWishlist(activeBook.id)}
                className={`flex-1 py-3 px-4 font-mono text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 cursor-pointer border-2 transition-all ${
                  wishlist.includes(activeBook.id)
                    ? 'border-[#FF5722] bg-[#FF5722] text-white shadow-xs'
                    : 'border-stone-900 bg-stone-900 text-stone-50 hover:bg-[#FF5722] hover:border-[#FF5722]'
                }`}
              >
                <Bookmark className="w-4 h-4 fill-current" />
                {wishlist.includes(activeBook.id) ? 'Saved to Wishlist' : 'Add to Sunday Wishlist'}
              </button>

              <button
                onClick={() => setActiveBook(null)}
                className="border-2 border-stone-300 bg-white px-5 py-3 font-mono text-xs uppercase tracking-wider text-stone-700 hover:border-stone-900 cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}