"use client";

import { useRef } from "react";
import Link from "next/link";
import { Category } from "@/lib/products";

export default function CategoryCarousel({ categories = [] }: { categories?: Category[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!categories || categories.length === 0) return null;

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === "left" ? -350 : 350;
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="relative z-10 py-24 border-t border-red-main/10 bg-bg overflow-hidden">
      
      {/* 1. UNIQUE PREMIUM BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Ambient Red Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] md:w-[50vw] h-[400px] bg-red-glow/10 blur-[150px] rounded-full"></div>
        
        {/* Grid Texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        {/* Spider Watermark (Optional, khub subtle) */}
        <img 
          src="/spider-bg.png" 
          alt="" 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] md:w-[80vw] max-w-none opacity-[0.05] mix-blend-screen rotate-12"
        />
        
        {/* Top & Bottom Gradient Fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-transparent to-bg"></div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-6 md:px-16 mb-12 relative z-20">
        <h2 className="font-display text-3xl md:text-5xl text-offwhite tracking-wide">
          SHOP BY <span className="text-red-glow drop-shadow-[0_0_15px_rgba(220,20,60,0.5)]">CATEGORY</span>
        </h2>
        
        <div className="flex gap-4">
          <button onClick={() => scroll("left")} className="w-12 h-12 rounded-full border border-gray-600/50 flex items-center justify-center text-gray-400 hover:text-red-glow hover:border-red-glow hover:bg-red-glow/10 transition-all duration-300 group backdrop-blur-sm">
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button onClick={() => scroll("right")} className="w-12 h-12 rounded-full border border-gray-600/50 flex items-center justify-center text-gray-400 hover:text-red-glow hover:border-red-glow hover:bg-red-glow/10 transition-all duration-300 group backdrop-blur-sm">
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      {/* Scrollable Container */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto px-6 md:px-16 pb-12 snap-x snap-mandatory scrollbar-hide items-center relative z-10"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {categories.map((cat) => (
          <Link 
            href={`/shop?category=${cat.name.toLowerCase()}`} 
            key={cat.id} 
            className="group relative shrink-0 w-64 md:w-80 aspect-[3/4] flex flex-col justify-end p-8 border border-gray-700/50 overflow-hidden snap-center transition-all duration-500 hover:border-red-glow hover:shadow-[0_0_40px_rgba(220,20,60,0.15)] rounded-xl"
          >
            {/* Image Background */}
            {cat.image ? (
              <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            ) : (
              <div className="absolute inset-0 bg-[#0a0a0a] transition-colors duration-500 group-hover:bg-[#1a0a0a]"></div>
            )}

            {/* Dark Overlay (Fade effect) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 group-hover:from-black/80 group-hover:via-black/30 transition-all duration-500"></div>

            {/* Grid Texture */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>

            {/* Red Gradient Glow (Hover) */}
            <div className="absolute inset-0 bg-gradient-to-t from-red-main/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Top Border Line (Premium Detail) */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-glow to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Content */}
            <div className="relative z-10 text-center w-full transform transition-transform duration-500 group-hover:-translate-y-1">
              <span className="font-display tracking-[0.15em] block text-offwhite text-3xl md:text-4xl group-hover:text-red-glow group-hover:drop-shadow-[0_0_10px_rgba(220,20,60,0.8)] transition-all duration-500">
                {cat.name.toUpperCase()}
              </span>
              <p className="text-[10px] md:text-xs text-gray-400 mt-3 tracking-[0.4em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                Explore
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}