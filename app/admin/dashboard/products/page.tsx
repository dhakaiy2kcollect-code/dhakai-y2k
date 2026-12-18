"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { deleteImageFromStorage } from "@/lib/deleteImage";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  stock_status?: string | null;
  image?: string | null;
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string, imageUrl?: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    if (imageUrl) await deleteImageFromStorage(imageUrl);
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) alert(error.message);
    else fetchProducts();
  };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const outOfStockCount = products.filter(
    (p) => p.stock_status === "outofstock" || p.stock === 0
  ).length;

  const stockLabel = (p: Product) => {
    if (p.stock_status === "outofstock" || p.stock === 0) {
      return { text: "Out of Stock", color: "text-red-500" };
    }
    if (p.stock_status === "prebooking") {
      return { text: "Pre Booking (2 Weeks)", color: "text-blue-400" };
    }
    return { text: "Limited Stock", color: "text-yellow-400" };
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl md:text-4xl text-offwhite">
            MANAGE <span className="text-red-glow">PRODUCTS</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {products.length} products • {outOfStockCount} out of stock
          </p>
        </div>
        <Link
          href="/admin/dashboard/products/new"
          className="bg-red-main text-offwhite font-display tracking-widest px-6 py-3 hover:bg-red-glow transition text-center text-sm"
        >
          + ADD PRODUCT
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full bg-[#0a0a0a] border border-gray-800 p-3 pl-10 text-offwhite placeholder-gray-500 focus:border-red-glow outline-none transition"
        />
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-32 bg-[#0a0a0a] border border-gray-800 animate-pulse rounded-lg" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-[#0a0a0a] border border-gray-800 rounded-lg">
          <p className="text-gray-400 mb-4">No products found.</p>
          <Link href="/admin/dashboard/products/new" className="text-red-glow underline">
            Add your first product
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => {
            const status = stockLabel(p);
            return (
              <div
                key={p.id}
                className="group bg-gradient-to-br from-[#0f0f0f] to-[#0a0a0a] border border-gray-800 hover:border-red-glow/50 p-4 rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(220,20,60,0.1)]"
              >
                <div className="flex gap-4">
                  <div className="w-20 h-20 bg-surface flex-shrink-0 flex items-center justify-center border border-gray-800 rounded overflow-hidden">
                    {p.image ? (
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <span className="text-[10px] text-gray-500">No Img</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-offwhite truncate">{p.name}</h3>
                    <p className="text-xs text-gray-500 capitalize mb-2">{p.category}</p>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-sm text-red-glow font-bold">৳ {p.price}</span>
                      <span className={`text-xs font-bold ${status.color}`}>
                        {status.text}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4 pt-4 border-t border-gray-800">
                  <Link
                    href={`/admin/dashboard/products/${p.id}/edit`}
                    className="flex-1 text-center text-blue-400 text-xs border border-blue-400/30 py-2 rounded hover:bg-blue-400/10 transition"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(p.id, p.image || undefined)}
                    className="flex-1 text-center text-red-500 text-xs border border-red-500/30 py-2 rounded hover:bg-red-500/10 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}