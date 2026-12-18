"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError(error.message); setLoading(false); }
    else router.push("/admin/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] max-w-[600px] h-[600px] bg-red-glow/10 blur-[150px] rounded-full pointer-events-none"></div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <Link href="/" className="font-display text-4xl text-offwhite">
            dhakai<span className="text-red-glow drop-shadow-[0_0_15px_rgba(220,20,60,0.6)]">.Y2K</span>
          </Link>
          <p className="text-gray-500 text-xs mt-2 tracking-[0.3em] uppercase">Admin Access</p>
        </div>

        <form onSubmit={handleLogin} className="bg-gradient-to-br from-[#0f0f0f] to-[#0a0a0a] border border-red-main/30 p-6 md:p-8 space-y-6 rounded-xl shadow-[0_0_40px_rgba(220,20,60,0.1)]">
          <div>
            <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">EMAIL</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-bg border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition rounded" placeholder="admin@dhakaiy2k.com" />
          </div>
          <div>
            <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">PASSWORD</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full bg-bg border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition rounded" placeholder="••••••••" />
          </div>
          {error && <p className="text-red-500 text-xs text-center">{error}</p>}
          <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-red-main to-red-glow text-offwhite font-display tracking-widest py-3 hover:opacity-90 transition disabled:opacity-50 rounded-lg">
            {loading ? "LOGGING IN..." : "LOGIN"}
          </button>
        </form>
        <p className="text-center text-xs text-gray-600 mt-6">© {new Date().getFullYear()} dhakai.Y2K</p>
      </div>
    </div>
  );
}