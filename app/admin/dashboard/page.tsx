"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Stats = {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  pendingOrders: number;
  deliveredOrders: number;
  lowStock: any[];
  recentOrders: any[];
  topProducts: { name: string; count: number; revenue: number }[];
  dailySales: { day: string; total: number }[];
};

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    totalSales: 0, totalOrders: 0, totalProducts: 0, pendingOrders: 0,
    deliveredOrders: 0, lowStock: [], recentOrders: [], topProducts: [], dailySales: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);

      // Orders
      const { data: orders } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      // Products
      const { data: products } = await supabase
        .from("products")
        .select("*");

      const totalSales = orders?.reduce((sum, o) => sum + (o.total || 0), 0) || 0;
      const totalOrders = orders?.length || 0;
      const totalProducts = products?.length || 0;
      const pendingOrders = orders?.filter(o => o.status === "pending").length || 0;
      const deliveredOrders = orders?.filter(o => o.status === "delivered").length || 0;

      // Low stock (<=5)
      const lowStock = (products || []).filter(p => p.stock <= 5).sort((a, b) => a.stock - b.stock);

      // Recent 5 orders
      const recentOrders = (orders || []).slice(0, 5);

      // Top selling products
      const productCount: Record<string, { count: number; revenue: number }> = {};
      orders?.forEach((o) => {
        (o.items || []).forEach((item: any) => {
          if (!productCount[item.name]) productCount[item.name] = { count: 0, revenue: 0 };
          productCount[item.name].count += item.quantity;
          productCount[item.name].revenue += item.price * item.quantity;
        });
      });
      const topProducts = Object.entries(productCount)
        .map(([name, v]) => ({ name, ...v }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      // Daily sales (last 7 days)
      const days: { day: string; total: number }[] = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dayStr = d.toLocaleDateString("en-US", { weekday: "short" });
        const dayTotal = orders
          ?.filter((o) => new Date(o.created_at).toDateString() === d.toDateString())
          .reduce((sum, o) => sum + (o.total || 0), 0) || 0;
        days.push({ day: dayStr, total: dayTotal });
      }

      setStats({
        totalSales, totalOrders, totalProducts, pendingOrders, deliveredOrders,
        lowStock, recentOrders, topProducts, dailySales: days,
      });
      setLoading(false);
    };

    fetchStats();
  }, []);

  const maxDaily = Math.max(...stats.dailySales.map(d => d.total), 1);

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-500/20 text-yellow-500",
    processing: "bg-blue-500/20 text-blue-400",
    shipped: "bg-purple-500/20 text-purple-400",
    delivered: "bg-green-500/20 text-green-500",
    cancelled: "bg-red-500/20 text-red-500",
  };

  return (
    <div className="w-full space-y-8">
      <div>
        <h1 className="font-display text-3xl md:text-4xl text-offwhite">
          DASHBOARD <span className="text-red-glow">OVERVIEW</span>
        </h1>
        <p className="text-gray-500 text-sm mt-2">Real-time store analytics</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-red-main/20 to-[#0a0a0a] border border-red-main/40 p-5 rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs uppercase tracking-widest text-gray-400">Total Sales</span>
            <svg className="w-5 h-5 text-red-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <p className="font-display text-3xl text-offwhite">৳ {stats.totalSales.toLocaleString()}</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500/20 to-[#0a0a0a] border border-blue-500/30 p-5 rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs uppercase tracking-widest text-gray-400">Total Orders</span>
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
          </div>
          <p className="font-display text-3xl text-offwhite">{stats.totalOrders}</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-500/20 to-[#0a0a0a] border border-yellow-500/30 p-5 rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs uppercase tracking-widest text-gray-400">Pending</span>
            <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <p className="font-display text-3xl text-offwhite">{stats.pendingOrders}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500/20 to-[#0a0a0a] border border-green-500/30 p-5 rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs uppercase tracking-widest text-gray-400">Products</span>
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
          </div>
          <p className="font-display text-3xl text-offwhite">{stats.totalProducts}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Link href="/admin/dashboard/products/new" className="bg-[#0a0a0a] border border-gray-800 p-4 rounded-lg hover:border-red-glow transition text-center">
          <p className="font-display text-sm text-offwhite">+ ADD PRODUCT</p>
        </Link>
        <Link href="/admin/dashboard/categories" className="bg-[#0a0a0a] border border-gray-800 p-4 rounded-lg hover:border-red-glow transition text-center">
          <p className="font-display text-sm text-offwhite">+ CATEGORY</p>
        </Link>
        <Link href="/admin/dashboard/orders" className="bg-[#0a0a0a] border border-gray-800 p-4 rounded-lg hover:border-red-glow transition text-center">
          <p className="font-display text-sm text-offwhite">VIEW ORDERS</p>
        </Link>
        <Link href="/admin/dashboard/messages" className="bg-[#0a0a0a] border border-gray-800 p-4 rounded-lg hover:border-red-glow transition text-center">
          <p className="font-display text-sm text-offwhite">MESSAGES</p>
        </Link>
      </div>

      {/* 2-column grid: Recent Orders + Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Orders */}
        <div className="bg-[#0a0a0a] border border-gray-800 p-5 rounded-lg">
          <h2 className="font-display text-lg text-offwhite tracking-widest mb-4">RECENT ORDERS</h2>
          {stats.recentOrders.length === 0 ? (
            <p className="text-gray-500 text-sm">No orders yet.</p>
          ) : (
            <div className="space-y-3">
              {stats.recentOrders.map((o) => (
                <div key={o.id} className="flex items-center justify-between border-b border-gray-800 pb-3 last:border-0">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-offwhite truncate">{o.order_number}</p>
                    <p className="text-xs text-gray-500 truncate">{o.full_name} • {o.district}</p>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <p className="text-sm text-red-glow font-bold">৳ {o.total}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${statusColors[o.status] || "bg-gray-700 text-gray-400"}`}>
                      {o.status?.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low Stock Alert */}
        <div className="bg-[#0a0a0a] border border-yellow-500/30 p-5 rounded-lg">
          <h2 className="font-display text-lg text-yellow-500 tracking-widest mb-4">⚠ LOW STOCK ALERT</h2>
          {stats.lowStock.length === 0 ? (
            <p className="text-gray-500 text-sm">All products are well stocked.</p>
          ) : (
            <div className="space-y-3">
              {stats.lowStock.slice(0, 6).map((p) => (
                <div key={p.id} className="flex items-center justify-between border-b border-gray-800 pb-3 last:border-0">
                  <p className="text-sm text-offwhite truncate">{p.name}</p>
                  <span className={`text-xs font-bold shrink-0 ml-2 ${p.stock === 0 ? "text-red-500" : "text-yellow-500"}`}>
                    {p.stock === 0 ? "OUT" : `${p.stock} left`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sales Chart (Last 7 Days) */}
      <div className="bg-[#0a0a0a] border border-gray-800 p-5 rounded-lg">
        <h2 className="font-display text-lg text-offwhite tracking-widest mb-6">SALES — LAST 7 DAYS</h2>
        <div className="flex items-end justify-between gap-2 h-40">
          {stats.dailySales.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex flex-col justify-end h-full">
                <div
                  className="w-full bg-gradient-to-t from-red-main to-red-glow rounded-t transition-all duration-500 hover:opacity-80"
                  style={{ height: `${(d.total / maxDaily) * 100}%`, minHeight: d.total > 0 ? "4px" : "0" }}
                  title={`৳ ${d.total}`}
                ></div>
              </div>
              <span className="text-[10px] text-gray-500 uppercase">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Selling Products */}
      <div className="bg-[#0a0a0a] border border-gray-800 p-5 rounded-lg">
        <h2 className="font-display text-lg text-offwhite tracking-widest mb-4">TOP SELLING PRODUCTS</h2>
        {stats.topProducts.length === 0 ? (
          <p className="text-gray-500 text-sm">No sales data yet.</p>
        ) : (
          <div className="space-y-3">
            {stats.topProducts.map((p, i) => (
              <div key={i} className="flex items-center justify-between border-b border-gray-800 pb-3 last:border-0">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-red-glow font-display text-lg shrink-0">#{i + 1}</span>
                  <p className="text-sm text-offwhite truncate">{p.name}</p>
                </div>
                <div className="text-right shrink-0 ml-2">
                  <p className="text-xs text-gray-400">{p.count} sold</p>
                  <p className="text-sm text-red-glow font-bold">৳ {p.revenue.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}