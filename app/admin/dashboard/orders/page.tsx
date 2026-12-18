"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import OrdersRealtime from "@/components/admin/OrdersRealtime";

type Order = {
  id: string;
  order_number: string;
  full_name: string;
  phone: string;
  email?: string | null;
  address: string;
  district: string;
  sub_district?: string | null;
  total: number;
  subtotal?: number;
  delivery_charge?: number;
  status: string;
  created_at: string;
  notes?: string | null;
  items: any[];
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [filter, setFilter] = useState("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkLoading, setBulkLoading] = useState(false);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setOrders(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const updateStatus = async (id: string, status: string) => {
    await supabase.from("orders").update({ status }).eq("id", id);
    fetchOrders();
  };

  const handleDelete = async (id: string, orderNumber: string) => {
    if (!confirm(`Delete order ${orderNumber}? This cannot be undone.`)) return;
    const { error } = await supabase.from("orders").delete().eq("id", id);
    if (error) alert(error.message);
    else {
      if (selectedOrder?.id === id) setSelectedOrder(null);
      setSelectedIds((prev) => prev.filter((x) => x !== id));
      fetchOrders();
    }
  };

  const statusOptions = ["pending", "processing", "shipped", "delivered", "cancelled"];
  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  /* ── Selection helpers ── */
  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((o) => o.id));
    }
  };

  const isAllSelected = filtered.length > 0 && selectedIds.length === filtered.length;

  /* ── Bulk actions ── */
  const bulkUpdateStatus = async (status: string) => {
    if (selectedIds.length === 0) return;
    if (!confirm(`Update ${selectedIds.length} order(s) to "${status}"?`)) return;
    setBulkLoading(true);
    await supabase.from("orders").update({ status }).in("id", selectedIds);
    setSelectedIds([]);
    await fetchOrders();
    setBulkLoading(false);
  };

  const bulkDelete = async () => {
    if (selectedIds.length === 0) return;
    if (!confirm(`Delete ${selectedIds.length} order(s)? This cannot be undone.`)) return;
    setBulkLoading(true);
    const { error } = await supabase.from("orders").delete().in("id", selectedIds);
    if (error) alert(error.message);
    setSelectedIds([]);
    await fetchOrders();
    setBulkLoading(false);
  };

  const statusColors: Record<string, string> = {
    pending: "text-yellow-500 bg-yellow-500/10 border-yellow-500/30",
    processing: "text-blue-400 bg-blue-400/10 border-blue-400/30",
    shipped: "text-purple-400 bg-purple-400/10 border-purple-400/30",
    delivered: "text-green-500 bg-green-500/10 border-green-500/30",
    cancelled: "text-red-500 bg-red-500/10 border-red-500/30",
  };

  const statusLabels: Record<string, string> = {
    all: "All", pending: "Pending", processing: "Processing",
    shipped: "Shipped", delivered: "Delivered", cancelled: "Cancelled",
  };

  const counts: Record<string, number> = {
    all: orders.length,
    pending: orders.filter(o => o.status === "pending").length,
    processing: orders.filter(o => o.status === "processing").length,
    shipped: orders.filter(o => o.status === "shipped").length,
    delivered: orders.filter(o => o.status === "delivered").length,
    cancelled: orders.filter(o => o.status === "cancelled").length,
  };

  return (
    <div className="w-full space-y-6">
      <OrdersRealtime onNew={fetchOrders} />

      <div>
        <h1 className="font-display text-3xl md:text-4xl text-offwhite">
          MANAGE <span className="text-red-glow">ORDERS</span>
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {orders.length} total orders • {counts.pending} pending
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {["all", ...statusOptions].map((s) => (
          <button
            key={s}
            onClick={() => { setFilter(s); setSelectedIds([]); }}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-full border transition flex items-center gap-2 ${
              filter === s
                ? "bg-red-glow text-offwhite border-red-glow shadow-[0_0_15px_rgba(220,20,60,0.3)]"
                : "border-gray-800 text-gray-400 hover:border-red-glow hover:text-red-glow"
            }`}
          >
            {statusLabels[s]}
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${filter === s ? "bg-black/20" : "bg-gray-800"}`}>
              {counts[s]}
            </span>
          </button>
        ))}
      </div>

      {/* Bulk action bar */}
      {selectedIds.length > 0 && (
        <div className="sticky top-4 z-30 bg-gradient-to-r from-red-main/20 to-[#0f0f0f] border border-red-glow/50 p-4 rounded-lg flex flex-wrap items-center gap-3 shadow-[0_0_30px_rgba(220,20,60,0.2)]">
          <span className="text-sm font-bold text-offwhite">
            {selectedIds.length} selected
          </span>
          <div className="h-5 w-px bg-gray-700"></div>
          <select
            disabled={bulkLoading}
            defaultValue=""
            onChange={(e) => { if (e.target.value) bulkUpdateStatus(e.target.value); e.target.value = ""; }}
            className="bg-bg border border-gray-700 p-2 text-xs text-offwhite rounded outline-none disabled:opacity-50"
          >
            <option value="" disabled>Change status…</option>
            {statusOptions.map((s) => (
              <option key={s} value={s}>{s.toUpperCase()}</option>
            ))}
          </select>
          <button
            disabled={bulkLoading}
            onClick={bulkDelete}
            className="text-red-500 text-xs font-bold border border-red-500/30 px-3 py-2 rounded hover:bg-red-500/10 transition disabled:opacity-50"
          >
            {bulkLoading ? "..." : "DELETE SELECTED"}
          </button>
          <button
            onClick={() => setSelectedIds([])}
            className="text-gray-400 text-xs underline ml-auto"
          >
            Clear
          </button>
        </div>
      )}

      {loading ? (
        <p className="text-gray-400">Loading orders...</p>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-[#0a0a0a] border border-gray-800 rounded-lg">
          <p className="text-gray-400">
            No {filter !== "all" ? filter : ""} orders found.
          </p>
        </div>
      ) : (
        <>
          {/* Select all row */}
          <label className="flex items-center gap-3 px-4 py-2 text-xs text-gray-400 uppercase tracking-widest cursor-pointer hover:text-offwhite transition">
            <input
              type="checkbox"
              checked={isAllSelected}
              onChange={toggleSelectAll}
              className="w-4 h-4 accent-red-glow"
            />
            Select all ({filtered.length})
          </label>

          <div className="space-y-3">
            {filtered.map((o, idx) => {
              const isSelected = selectedIds.includes(o.id);
              return (
                <div
                  key={o.id}
                  className={`bg-gradient-to-br from-[#0f0f0f] to-[#0a0a0a] border p-4 rounded-lg transition-all ${
                    isSelected
                      ? "border-red-glow shadow-[0_0_20px_rgba(220,20,60,0.2)]"
                      : "border-gray-800 hover:border-red-glow/40"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1 min-w-0">
                      {/* Checkbox + serial */}
                      <div className="flex flex-col items-center gap-1 shrink-0">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelect(o.id)}
                          className="w-4 h-4 accent-red-glow cursor-pointer"
                        />
                        <span className="text-[10px] text-gray-600 font-display">
                          #{idx + 1}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-display text-lg text-offwhite">{o.order_number}</span>
                          <span className={`text-[10px] px-2 py-1 rounded-full border uppercase font-bold ${statusColors[o.status] || "bg-gray-700 text-gray-400"}`}>
                            {o.status}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{new Date(o.created_at).toLocaleString()}</p>
                        <p className="text-sm text-gray-400 mt-2 truncate">
                          {o.full_name} • {o.phone} • {o.district}
                        </p>

                        {/* Item thumbnails */}
                        <div className="flex items-center gap-2 mt-3">
                          {(o.items || []).slice(0, 4).map((item: any, i: number) => (
                            <div key={i} className="relative w-10 h-10 border border-gray-800 rounded overflow-hidden bg-surface flex-shrink-0">
                              {item.image ? (
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-[8px] text-gray-600">No</div>
                              )}
                            </div>
                          ))}
                          {(o.items || []).length > 4 && (
                            <span className="text-xs text-gray-500">+{o.items.length - 4}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="font-display text-xl text-red-glow">৳ {o.total}</span>

                      <select
                        value={o.status}
                        onChange={(e) => updateStatus(o.id, e.target.value)}
                        className={`p-2 text-xs font-bold uppercase outline-none rounded border cursor-pointer transition ${statusColors[o.status] || "bg-bg border-gray-700 text-offwhite"}`}
                      >
                        {statusOptions.map((s) => (
                          <option key={s} value={s} className="bg-bg text-offwhite">
                            {s.toUpperCase()}
                          </option>
                        ))}
                      </select>

                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="text-blue-400 text-xs hover:underline border border-blue-400/30 px-3 py-1.5 rounded hover:bg-blue-400/10 transition"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDelete(o.id, o.order_number)}
                        className="text-red-500 text-xs hover:underline border border-red-500/30 px-3 py-1.5 rounded hover:bg-red-500/10 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="bg-[#0a0a0a] border border-red-main/30 p-6 md:p-8 max-w-lg w-full max-h-[85vh] overflow-y-auto relative rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setSelectedOrder(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              ✕
            </button>

            <h2 className="font-display text-2xl text-offwhite mb-1">
              ORDER {selectedOrder.order_number}
            </h2>
            <p className="text-xs text-gray-500 mb-6">
              {new Date(selectedOrder.created_at).toLocaleString()}
            </p>

            <div className="space-y-2 text-sm text-gray-400 mb-6 border-b border-gray-800 pb-6">
              <p><strong className="text-offwhite">Name:</strong> {selectedOrder.full_name}</p>
              <p><strong className="text-offwhite">Phone:</strong> {selectedOrder.phone}</p>
              {selectedOrder.email && (
                <p><strong className="text-offwhite">Email:</strong> {selectedOrder.email}</p>
              )}
              <p>
                <strong className="text-offwhite">Address:</strong>{" "}
                {selectedOrder.address}
                {selectedOrder.sub_district ? `, ${selectedOrder.sub_district}` : ""}, {selectedOrder.district}
              </p>
              {selectedOrder.notes && (
                <p><strong className="text-offwhite">Notes:</strong> {selectedOrder.notes}</p>
              )}
            </div>

            <h3 className="font-display text-lg text-offwhite mb-3">ITEMS</h3>
            <div className="space-y-3">
              {(selectedOrder.items || []).map((item, i) => (
                <div key={i} className="flex items-center gap-3 border-b border-gray-800 pb-3">
                  <div className="w-14 h-14 border border-gray-800 rounded overflow-hidden bg-surface flex-shrink-0">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[8px] text-gray-600">No Img</div>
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

            <div className="mt-4 pt-4 border-t border-gray-800 space-y-2 text-sm">
              {selectedOrder.subtotal !== undefined && (
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span><span>৳ {selectedOrder.subtotal}</span>
                </div>
              )}
              {selectedOrder.delivery_charge !== undefined && (
                <div className="flex justify-between text-gray-400">
                  <span>Delivery</span><span>৳ {selectedOrder.delivery_charge}</span>
                </div>
              )}
              <div className="flex justify-between font-display text-xl text-red-glow pt-2">
                <span>TOTAL</span><span>৳ {selectedOrder.total}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}