"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Product } from "@/lib/products";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  
  const [query, setQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Database theke sob product load koro
  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase.from("products").select("*");
      if (data && !error) {
        setAllProducts(data);
      }
    };
    fetchProducts();
  }, []);

  // Click outside korle dropdown bondho hobe
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Type korle suggestions update hobe
  useEffect(() => {
    if (query.trim().length > 0) {
      const filtered = allProducts.filter((p) => 
        p.name.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
      setIsOpen(true);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  }, [query, allProducts]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setIsOpen(false);
      router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full md:w-80 z-50">
      <form onSubmit={handleSubmit} className="relative group">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => { if (query.trim()) setIsOpen(true); }}
          placeholder="Search products..." 
          className="w-full bg-surface/50 border border-gray-700 py-3 pl-12 pr-4 text-offwhite placeholder-gray-500 focus:outline-none focus:border-red-glow transition-all"
        />
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-red-glow transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </form>

      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-full left-0 w-full mt-2 bg-[#0f0f0f] border border-gray-700 shadow-2xl rounded-sm overflow-hidden">
          {suggestions.map((product) => (
            <Link 
              key={product.id} 
              href={`/product/${product.id}`}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-4 p-3 hover:bg-surface transition-colors border-b border-gray-800 last:border-0"
            >
              <div className="w-10 h-10 bg-black border border-gray-700 flex items-center justify-center flex-shrink-0">
                {product.image ? (
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-[8px] text-gray-600 text-center leading-tight">IMG</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display text-sm text-offwhite truncate">{product.name}</p>
                <p className="text-xs text-red-glow font-bold">৳ {product.price}</p>
              </div>
            </Link>
          ))}
          
          <button 
            onClick={handleSubmit}
            className="w-full text-center py-3 text-xs font-bold tracking-widest text-gray-400 hover:text-red-glow bg-black/50 transition-colors"
          >
            VIEW ALL RESULTS
          </button>
        </div>
      )}
    </div>
  );
}