"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import Sidebar from "@/components/admin/Sidebar";

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isLoginPage = pathname === "/admin/login";

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {!isLoginPage && (
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      )}

      <main className={`flex-1 ${!isLoginPage ? "md:ml-64" : ""} transition-all duration-300`}>
        {!isLoginPage && (
          <div className="md:hidden sticky top-0 z-30 bg-[#0a0a0a] border-b border-gray-800 px-4 h-16 flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="text-gray-400 hover:text-offwhite"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="font-display text-xl text-offwhite">
              dhakai<span className="text-red-glow">.Y2K</span>
            </span>
          </div>
        )}

        <div className="p-4 md:p-8">{children}</div>
      </main>
    </div>
  );
}