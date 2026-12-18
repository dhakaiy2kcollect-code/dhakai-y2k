"use client";

import { useCart } from "@/context/CartContext";

export default function Toast() {
  const { toast } = useCart();

  if (!toast.isVisible) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="bg-[#0f0f0f] border border-red-glow/50 text-offwhite px-6 py-4 rounded-full shadow-[0_0_30px_rgba(220,20,60,0.3)] flex items-center gap-3">
        <div className="w-6 h-6 rounded-full bg-red-glow/20 flex items-center justify-center">
          <svg className="w-3 h-3 text-red-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
        </div>
        <span className="font-display tracking-widest text-sm">{toast.message}</span>
      </div>
    </div>
  );
}