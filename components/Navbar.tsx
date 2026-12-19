"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "SHOP", href: "/shop" },
    { name: "ABOUT", href: "/about" },
    { name: "CONTACT", href: "/contact" },
  ];

  return (
    <>
      <div 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
          mounted ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        } ${isScrolled ? "pt-4 md:pt-6 px-2 md:px-4" : "pt-0 px-0"}`}
      >
        
        <nav 
          className={`mx-auto transition-all duration-500 ease-in-out flex items-center justify-between
            ${isScrolled 
              ? "w-[95%] md:w-[90%] xl:max-w-[1400px] bg-[#0f0f0f]/90 backdrop-blur-xl border border-gray-700/50 rounded-full shadow-lg px-4 md:px-8 h-16 md:h-20" 
              : "w-full bg-transparent border-transparent px-6 md:px-16 h-20 md:h-24"
            }
          `}
        >
          <div className="flex items-center z-50">
            <Logo />
          </div>

          <div className="hidden md:flex flex-1 justify-center gap-10 font-display tracking-widest text-sm text-gray-400">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`hover:text-red-glow transition-colors relative group ${pathname === link.href ? 'text-red-glow' : ''}`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-0 w-full h-[2px] bg-red-glow transition-transform duration-300 origin-left ${pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3 md:gap-4 z-50">
            
            <Link 
              href="/track-order"
              className="hidden md:flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full border border-gray-600 text-gray-300 hover:border-red-glow hover:text-red-glow transition-all duration-300 group relative bg-black/50 md:bg-transparent"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 md:w-5 md:h-5 group-hover:scale-110 transition-transform">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
            </Link>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full border border-gray-600 text-gray-300 hover:border-red-glow hover:text-red-glow transition-all duration-300 group relative bg-black/50 md:bg-transparent"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 md:w-5 md:h-5 group-hover:scale-110 transition-transform">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-glow text-offwhite text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-gray-600 text-gray-300 hover:border-red-glow hover:text-red-glow transition-all duration-300 bg-black/50"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-[#0a0a0a] z-40 flex flex-col md:hidden">
          <div className="h-24 w-full"></div>
          <div className="flex-1 flex flex-col items-center justify-center gap-8 font-display text-3xl tracking-widest">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`hover:text-red-glow ${pathname === link.href ? 'text-red-glow' : 'text-gray-200'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/track-order" onClick={() => setIsOpen(false)} className="text-gray-200 hover:text-red-glow text-2xl">
              TRACK ORDER
            </Link>
          </div>
          <div className="pb-16 flex justify-center w-full">
             <button 
               onClick={() => { setIsOpen(false); setIsCartOpen(true); }}
               className="flex items-center justify-center w-14 h-14 rounded-full border border-gray-600 text-gray-300 hover:border-red-glow hover:text-red-glow group relative"
             >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-glow text-offwhite text-[12px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
          </div>
        </div>
      )}
    </>
  );
}