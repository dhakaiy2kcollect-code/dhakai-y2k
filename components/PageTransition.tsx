"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsVisible(false);
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Home page e kono animation hobe na
  if (pathname === "/") {
    return <>{children}</>;
  }

  // Baki sob page e slide animation hobe
  return (
    <div 
      className={`transition-transform duration-400 ease-out ${
        isVisible ? 'translate-y-0' : '-translate-y-8'
      }`}
    >
      {children}
    </div>
  );
}