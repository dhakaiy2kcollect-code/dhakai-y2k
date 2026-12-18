"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

type Order = {
  id: string;
  order_number: string;
  full_name: string;
  total: number;
  status: string;
  created_at: string;
  address?: string;
  district?: string;
  items: any[];
};

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber.trim()) return;

    setLoading(true);
    setError("");
    setOrder(null);

    try {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("order_number", orderNumber.trim())
        .single();

      if (error || !data) {
        setError("Order not found. Please check your order number.");
      } else {
        setOrder(data);
      }
    } catch {
      setError("Failed to track order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const statusSteps = ["pending", "processing", "shipped", "delivered"];
  const currentStatusIndex = order ? statusSteps.indexOf(order.status) : -1;

  const statusColors: Record<string, string> = {
    pending: "text-yellow-500 bg-yellow-500/10 border-yellow-500/30",
    processing: "text-blue-400 bg-blue-400/10 border-blue-400/30",
    shipped: "text-purple-400 bg-purple-400/10 border-purple-400/30",
    delivered: "text-green-500 bg-green-500/10 border-green-500/30",
    cancelled: "text-red-500 bg-red-500/10 border-red-500/30",
  };

  return (
    <div className="relative min-h-screen pt-32 pb-20 px-6 md:px-16 bg-bg overflow-hidden">
      
      {/* Premium Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-[900px] h-[500px] bg-red-main/10 blur-[150px] rounded-full"></div>
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#0a0a0a_90%)]"></div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-7xl text-offwhite">
            TRACK <span className="text-red-glow drop-shadow-[0_0_15px_rgba(220,20,60,0.4)]">ORDER</span>
          </h1>
          <p className="text-gray-400 mt-4 tracking-widest uppercase text-xs md:text-sm">
            Enter your order number to track
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <input
              type="text"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="DHAKAI-XXXXX"
              className="w-full bg-bg border border-gray-700 p-4 pl-12 text-offwhite placeholder-gray-500 focus:outline-none focus:border-red-glow transition rounded-lg"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-red-main to-red-glow text-offwhite font-display tracking-widest px-8 py-4 hover:opacity-90 transition rounded-lg shadow-[0_0_20px_rgba(220,20,60,0.3)] disabled:opacity-50"
          >
            {loading ? "SEARCHING..." : "TRACK"}
          </button>
        </form>

        {error && (
          <div className="text-center mb-8 p-4 border border-red-500/30 bg-red-500/5 rounded-lg">
            <p className="text-red-500 text-sm">{error}</p>
          </div>
        )}

        {/* Order Details */}
        {order && (
          <div className="bg-gradient-to-br from-[#0f0f0f] to-[#0a0a0a] border border-red-main/30 p-6 md:p-8 space-y-8 rounded-xl shadow-[0_0_40px_rgba(220,20,60,0.1)]">
            
            {/* Order Info */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-800 pb-6">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Order Number</p>
                <p className="font-display text-2xl text-offwhite">{order.order_number}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {new Date(order.created_at).toLocaleString()}
                </p>
              </div>
              <div className="text-left md:text-right">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Total</p>
                <p className="font-display text-2xl text-red-glow drop-shadow-[0_0_10px_rgba(220,20,60,0.4)]">
                  ৳ {order.total}
                </p>
                <span className={`inline-block mt-2 text-[10px] px-2 py-1 rounded-full border uppercase font-bold ${statusColors[order.status] || "bg-gray-700 text-gray-400"}`}>
                  {order.status}
                </span>
              </div>
            </div>

            {/* Status Timeline */}
            {order.status !== "cancelled" ? (
              <div>
                <h3 className="font-display text-xl text-offwhite tracking-widest mb-6">ORDER STATUS</h3>
                <div className="flex items-center justify-between relative">
                  <div className="absolute top-4 left-0 w-full h-0.5 bg-gray-800">
                    <div
                      className="h-full bg-gradient-to-r from-red-main to-red-glow transition-all duration-700 shadow-[0_0_10px_rgba(220,20,60,0.6)]"
                      style={{ width: `${(currentStatusIndex / (statusSteps.length - 1)) * 100}%` }}
                    ></div>
                  </div>

                  {statusSteps.map((step, index) => {
                    const isCompleted = index <= currentStatusIndex;
                    const isCurrent = index === currentStatusIndex;
                    return (
                      <div key={step} className="flex flex-col items-center relative z-10">
                        <div
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                            isCompleted
                              ? "border-red-glow bg-red-glow/20 shadow-[0_0_15px_rgba(220,20,60,0.5)]"
                              : "border-gray-700 bg-bg"
                          } ${isCurrent ? "animate-pulse" : ""}`}
                        >
                          {isCompleted && (
                            <svg className="w-4 h-4 text-red-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className={`mt-2 text-[10px] md:text-xs uppercase tracking-wider text-center ${isCompleted ? "text-offwhite" : "text-gray-600"}`}>
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="p-4 border border-red-500/30 bg-red-500/5 rounded-lg text-center">
                <p className="text-red-500 text-sm font-bold uppercase tracking-widest">
                  This order has been cancelled.
                </p>
              </div>
            )}

            {/* Items */}
            <div>
              <h3 className="font-display text-xl text-offwhite tracking-widest mb-4">ITEMS</h3>
              <div className="space-y-3">
                {(order.items || []).map((item, i) => (
                  <div key={i} className="flex items-center gap-3 border-b border-gray-800 pb-3">
                    <div className="w-12 h-12 border border-gray-800 rounded overflow-hidden bg-surface flex-shrink-0">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[8px] text-gray-600">No</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-offwhite truncate">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity} × ৳ {item.price}</p>
                    </div>
                    <span className="text-sm text-red-glow font-bold shrink-0">
                      ৳ {item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Buttons */}
            <div className="pt-6 border-t border-gray-800 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/shop"
                className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-main to-red-glow text-offwhite font-display tracking-widest px-8 py-3 hover:opacity-90 transition-all rounded-lg shadow-[0_0_20px_rgba(220,20,60,0.3)]"
              >
                <svg
                  className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                CONTINUE SHOPPING
              </Link>

              <Link
                href="/"
                className="group inline-flex items-center justify-center gap-2 border border-gray-700 text-gray-300 font-display tracking-widest px-8 py-3 hover:border-red-glow hover:text-red-glow transition-all rounded-lg"
              >
                BACK TO HOME
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}