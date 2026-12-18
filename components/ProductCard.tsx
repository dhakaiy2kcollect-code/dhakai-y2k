"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/products";
import { useState } from "react";

export default function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false);
  const onSale = product.old_price && product.old_price > product.price;
  const isOutOfStock = product.stock_status === "outofstock" || product.stock === 0;

  const hasMultipleImages = product.images && product.images.length > 1;
  const secondImage = hasMultipleImages ? product.images![1] : null;

  return (
    <Link
      href={`/product/${product.id}`}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative w-full aspect-square overflow-hidden bg-surface border border-red-main/30 group-hover:border-red-glow transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(220,20,60,0.4)]">
        
        {/* Main Image */}
        <div className="absolute inset-0 w-full h-full">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] via-black to-[#2a0000] flex items-center justify-center p-4">
              <span className="text-center font-display text-2xl tracking-widest text-gray-600">
                {product.name}
              </span>
            </div>
          )}
        </div>

        {/* Second Image (Hover) */}
        {hasMultipleImages && (
          <div className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"}`}>
            <Image
              src={secondImage!}
              alt={`${product.name} - View 2`}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        )}

        {/* Sale Badge */}
        {onSale && !isOutOfStock && (
          <span className="absolute top-3 left-3 bg-red-main text-offwhite text-xs font-display px-2 py-1 tracking-wider z-10">
            SALE
          </span>
        )}

        {/* Out of Stock Overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center z-10">
            <span className="border border-red-glow text-red-glow font-display tracking-widest text-sm px-4 py-2 bg-black/50">
              OUT OF STOCK
            </span>
          </div>
        )}
      </div>
      
      <div className="mt-3">
        <h3 className="font-display text-lg tracking-wide text-offwhite group-hover:text-red-glow transition-colors truncate">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 text-sm mt-1">
          <span className="text-red-glow font-semibold">৳ {product.price}</span>
          {onSale && <span className="line-through text-gray-600">৳ {product.old_price}</span>}
        </div>
      </div>
    </Link>
  );
}