import React from 'react';
import { WoodcutCorner } from './StorybookIllustrations';

export default function ArchitecturalFrame({ src, alt, caption, location, isColor = false }) {
  return (
    <div className="relative mx-auto max-w-4xl pt-8 pb-4">
      
      {/* Outer Classical Storybook Plate */}
      <div className="relative border-2 border-stone-900 p-3 sm:p-4 bg-[#FAF7F0] shadow-sm">
        
        {/* 4 Engraved Woodcut Corner Flourishes */}
        <div className="absolute top-1 left-1"><WoodcutCorner position="top-left" /></div>
        <div className="absolute top-1 right-1"><WoodcutCorner position="top-right" /></div>
        <div className="absolute bottom-1 left-1"><WoodcutCorner position="bottom-left" /></div>
        <div className="absolute bottom-1 right-1"><WoodcutCorner position="bottom-right" /></div>

        {/* Archival Double-Rule Border */}
        <div className="border border-stone-400 p-2 sm:p-3 bg-white relative">
          
          {/* Roman Lintel Header / Arch Top */}
          <div className="text-center py-2 border-b border-stone-300 mb-3 font-serif italic text-xs tracking-widest text-stone-600">
            — THE GATHERING UNDER THE TREES —
          </div>

          {/* Cathedral Arch Window (Moodboard 5 & 6) */}
          <div className="relative overflow-hidden rounded-t-[120px] sm:rounded-t-[180px] border-2 border-stone-900 shadow-inner">
            <img 
              src={src} 
              alt={alt} 
              className={`w-full h-[440px] sm:h-[560px] object-cover transition-all duration-700 ${
                isColor 
                  ? 'brightness-105 contrast-105' 
                  : 'grayscale contrast-125 brightness-95'
              }`}
            />

            {/* Inked Vignette Shadow */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-stone-950/20 pointer-events-none" />

            {/* Hand-drawn Floating Badge inside the window */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white font-mono text-xs">
              <div className="bg-stone-950/85 backdrop-blur-xs border border-white/40 px-3 py-1.5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5722] animate-pulse" />
                <span className="tracking-widest uppercase text-[10px]">{location}</span>
              </div>
              <span className="hidden sm:inline bg-stone-950/85 border border-white/40 px-3 py-1.5 text-[10px] tracking-wider uppercase text-stone-200">
                {caption}
              </span>
            </div>
          </div>

          {/* Pediment Base Inscription */}
          <div className="pt-3 px-2 flex justify-between items-center text-[10px] font-mono text-stone-500 border-t border-stone-200 mt-3">
            <span>PLATE NO. 01 • CHURCHGATE</span>
            <span className="text-[#FF5722] font-semibold">● INK IMPRINT VERIFIED</span>
          </div>

        </div>

      </div>

    </div>
  );
}