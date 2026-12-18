"use client";

import { useState } from "react";

export default function ProductImageCarousel({
  images,
  productName,
  isOutOfStock,
}: {
  images: string[];
  productName: string;
  isOutOfStock: boolean;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const displayImages = images && images.length > 0 ? images : ["placeholder"];

  const nextImage = () => {
    if (currentIndex < displayImages.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const prevImage = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  return (
    <div className="flex flex-col gap-4">
      
      {/* Main Image Viewer */}
      <div className="relative aspect-square bg-[#0a0a0a] border border-gray-800 overflow-hidden group">
        
        {/* Slider Container */}
        <div
          className="flex h-full w-full transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {displayImages.map((img, index) => (
            <div key={index} className="w-full h-full shrink-0 relative bg-[#0a0a0a]">
              {img === "placeholder" ? (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] via-black to-[#2a0000]">
                  <span className="font-display text-3xl md:text-4xl text-gray-600 text-center px-8">
                    {productName}
                  </span>
                </div>
              ) : (
                <img
                  src={img}
                  alt={`${productName} - Image ${index + 1}`}
                  className="w-full h-full object-cover pointer-events-none"
                />
              )}
            </div>
          ))}
        </div>

        {/* Arrows */}
        {currentIndex > 0 && (
          <button
            onClick={prevImage}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-black/60 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-red-glow transition-colors z-10"
          >
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        {currentIndex < displayImages.length - 1 && (
          <button
            onClick={nextImage}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-black/60 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-red-glow transition-colors z-10"
          >
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

        {/* Out of stock overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-20">
            <span className="border border-red-glow text-red-glow font-display tracking-widest text-2xl px-8 py-4 bg-black/50">
              OUT OF STOCK
            </span>
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {displayImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`relative w-16 h-16 md:w-20 md:h-20 shrink-0 border flex items-center justify-center bg-[#0a0a0a] overflow-hidden transition-all duration-300 ${
                currentIndex === i
                  ? "border-red-glow opacity-100"
                  : "border-gray-700 opacity-50 hover:opacity-100"
              }`}
            >
              {img === "placeholder" ? (
                <span className="text-[10px] text-gray-500 text-center px-1">{productName}</span>
              ) : (
                <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}