"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Product } from "@/lib/products";

export default function ProductCarousel({ 
  products, 
  title, 
  titleHighlight, 
  categoryId 
}: { 
  products: Product[], 
  title: string, 
  titleHighlight: string,
  categoryId: string 
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (!products || products.length === 0) return null;

  const handleNext = () => {
    if (activeIndex < products.length - 1) setActiveIndex(activeIndex + 1);
  };

  const handlePrev = () => {
    if (activeIndex > 0) setActiveIndex(activeIndex - 1);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (diff > 50) handleNext();
    else if (diff < -50) handlePrev();
    touchStartX.current = null;
  };

  return (
    <section className="relative z-10 py-16 border-t border-red-main/10 bg-bg overflow-hidden flex flex-col items-center">
      
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-red-main/10 blur-[150px] rounded-full"></div>
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#0a0a0a_90%)]"></div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-6 md:px-16 mb-8 md:mb-12 w-full max-w-7xl relative z-20">
        <h2 className="font-display text-2xl md:text-5xl text-offwhite">
          {title} <span className="text-red-glow">{titleHighlight}</span>
        </h2>
        
        <Link href={`/shop?category=${categoryId}`} className="hidden md:block text-sm font-display tracking-widest text-red-glow hover:text-offwhite transition underline underline-offset-4">
          VIEW ALL
        </Link>
      </div>

      {/* Carousel Container */}
      <div 
        className="relative w-full h-[400px] md:h-[550px] flex items-center justify-center perspective-[1200px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        
        {/* Left Arrow (Mobile e choto, PC te boro) */}
        <button 
          onClick={handlePrev} 
          disabled={activeIndex === 0} 
          className="absolute left-2 md:left-[10%] z-30 w-10 h-10 md:w-14 md:h-14 rounded-full border border-gray-600 bg-black/60 backdrop-blur-md flex items-center justify-center text-gray-300 hover:text-red-glow hover:border-red-glow hover:bg-red-glow/10 transition-all disabled:opacity-20 disabled:cursor-not-allowed"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>

        {/* Right Arrow */}
        <button 
          onClick={handleNext} 
          disabled={activeIndex === products.length - 1} 
          className="absolute right-2 md:right-[10%] z-30 w-10 h-10 md:w-14 md:h-14 rounded-full border border-gray-600 bg-black/60 backdrop-blur-md flex items-center justify-center text-gray-300 hover:text-red-glow hover:border-red-glow hover:bg-red-glow/10 transition-all disabled:opacity-20 disabled:cursor-not-allowed"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>

        {/* Cards */}
        {products.map((product, i) => {
          const offset = i - activeIndex;
          if (Math.abs(offset) > 2) return null;

          // Mobile e card choto, PC te boro
          const translateX = offset * (typeof window !== "undefined" && window.innerWidth < 768 ? 50 : 70);
          const rotateY = offset * -15;
          const scale = 1 - Math.abs(offset) * 0.15;
          const zIndex = 10 - Math.abs(offset);
          const opacity = 1 - Math.abs(offset) * 0.4;
          const onSale = product.old_price && product.old_price > product.price;

          return (
            <Link 
              href={`/product/${product.id}`} 
              key={product.id} 
              className="absolute w-56 md:w-80 h-[320px] md:h-[450px] flex flex-col justify-end p-4 md:p-6 transition-all duration-500 ease-out cursor-pointer rounded-lg overflow-hidden group shadow-2xl"
              style={{
                transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                zIndex: zIndex,
                opacity: opacity,
              }}
            >
              <div className="absolute inset-0 bg-[#0a0a0a]">
                {product.image ? (
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4 bg-gradient-to-br from-[#1a1a1a] via-black to-[#2a0000]">
                    <span className="font-display text-lg md:text-xl text-gray-600 text-center">{product.name}</span>
                  </div>
                )}
              </div>
              
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500"></div>

              <div className={`absolute inset-0 border-2 rounded-lg transition-colors duration-500 ${
                offset === 0 ? "border-red-glow shadow-[0_0_30px_rgba(220,20,60,0.4)]" : "border-gray-700/50 group-hover:border-gray-500"
              }`}></div>

              <div className={`absolute inset-0 bg-gradient-to-t from-red-main/80 via-transparent to-transparent transition-opacity duration-500 ${
                offset === 0 ? "opacity-100" : "opacity-0"
              }`}></div>

              {onSale && (
                <span className="absolute top-3 left-3 bg-red-main text-offwhite text-[10px] md:text-xs font-display px-2 py-1 tracking-wider z-20">
                  SALE
                </span>
              )}

              <div className="relative z-10 text-center w-full transform transition-transform duration-500 group-hover:-translate-y-2">
                <span className={`font-display tracking-[0.1em] block transition-colors duration-500 text-base md:text-2xl ${
                  offset === 0 ? 'text-red-glow drop-shadow-[0_0_10px_rgba(220,20,60,0.8)]' : 'text-offwhite'
                }`}>
                  {product.name}
                </span>
                <div className="flex items-center justify-center gap-2 mt-1 md:mt-2">
                  <span className={`text-xs md:text-sm font-bold ${offset === 0 ? 'text-white' : 'text-gray-400'}`}>
                    ৳ {product.price}
                  </span>
                  {onSale && <span className="text-[10px] md:text-xs text-gray-500 line-through">৳ {product.old_price}</span>}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}