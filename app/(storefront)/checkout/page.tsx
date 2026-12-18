"use client";

import { useState, Suspense, useMemo, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import bd from "bd-geojson";
import { supabase } from "@/lib/supabase";
import { getSettings } from "@/lib/products";

type DeliveryZone = "inside" | "outside";

const INSIDE_DHAKA_SUB_DISTRICTS = [
  "Dhamrai", "Dohar", "Keraniganj", "Nawabganj", "Savar",
  "Dhaka Metro (Gulshan)", "Dhaka Metro (Mirpur)", "Dhaka Metro (Uttara)",
  "Dhaka Metro (Dhanmondi)", "Dhaka Metro (Motijheel)", "Dhaka Metro (Old Dhaka)"
];

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-bg pt-32 text-center text-gray-400">Loading Checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}

function CheckoutContent() {
  const { cart, cartTotal, clearCart } = useCart();

  const [submitted, setSubmitted] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [deliveryZone, setDeliveryZone] = useState<DeliveryZone>("inside");
  const [deliveryCharges, setDeliveryCharges] = useState({ inside: 80, outside: 150 });

  const [form, setForm] = useState({
    fullName: "", phone: "", email: "", instagram: "",
    address: "", district: "", subDistrict: "", notes: "",
  });

  useEffect(() => {
    const loadSettings = async () => {
      const settings = await getSettings();
      setDeliveryCharges({
        inside: parseInt(settings["delivery_charge_inside"] || "80"),
        outside: parseInt(settings["delivery_charge_outside"] || "150"),
      });
    };
    loadSettings();
  }, []);

  const dhakaDivision = bd.getDivisions().find((d: any) => d.name === "Dhaka");
  const dhakaDistricts = dhakaDivision ? bd.getDistrictsByDivision(dhakaDivision.id) : [];
  const dhakaDistrict = dhakaDistricts.find((d: any) => d.name === "Dhaka");
  const allDistricts = bd.getDistricts();
  const outsideDhakaDistricts = allDistricts.filter((d: any) => d.name !== "Dhaka");

  const availableDistricts = deliveryZone === "inside" ? [dhakaDistrict].filter(Boolean) : outsideDhakaDistricts;

  const availableSubDistricts = useMemo(() => {
    if (!form.district) return [];
    if (form.district === "Dhaka") return INSIDE_DHAKA_SUB_DISTRICTS;
    const selectedDistrict = allDistricts.find((d: any) => d.name === form.district);
    return selectedDistrict ? bd.getUpazilasByDistrict(selectedDistrict.id).map((u: any) => u.name) : [];
  }, [form.district, allDistricts]);

  const handleZoneChange = (zone: DeliveryZone) => {
    setDeliveryZone(zone);
    setForm({ ...form, district: "", subDistrict: "" });
    setErrors({ ...errors, district: "", subDistrict: "" });
  };

  const deliveryCharge = deliveryCharges[deliveryZone];
  const total = cartTotal + deliveryCharge;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^01[3-9]\d{8}$/.test(form.phone.replace(/\s/g, ""))) newErrors.phone = "Enter a valid BD number (01XXXXXXXXX)";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.district) newErrors.district = "District is required";
    if (!form.subDistrict) newErrors.subDistrict = "Sub-district is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);

    try {
      const orderNum = `DHAKAI-${Math.floor(Math.random() * 100000)}`;
      const orderItems = cart.map((item) => ({
        id: item.product.id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        image: item.product.image,
        color: item.color || null,
      }));

      const { error: orderError } = await supabase.from("orders").insert({
        order_number: orderNum, full_name: form.fullName, phone: form.phone,
        email: form.email || null, instagram: form.instagram || null,
        delivery_zone: deliveryZone, address: form.address, district: form.district,
        sub_district: form.subDistrict, notes: form.notes || null,
        payment_method: "cod", subtotal: cartTotal, delivery_charge: deliveryCharge,
        total: total, status: "pending", items: orderItems,
      });

      if (orderError) throw orderError;

      for (const item of cart) {
        const newStock = Math.max(0, item.product.stock - item.quantity);
        await supabase.from("products").update({ stock: newStock }).eq("id", item.product.id);
      }

      setOrderNumber(orderNum);
      setSubmitted(true);
      clearCart();
    } catch (err: any) {
      console.error("Order failed:", err);
      alert("Order failed. Please try again. Error: " + err.message);
    } finally {
      setSending(false);
    }
  };

  if (cart.length === 0 && !submitted) {
    return (
      <main className="relative min-h-screen bg-bg pt-32 pb-20 px-6 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-[900px] h-[500px] bg-red-main/10 blur-[150px] rounded-full"></div>
          <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#0a0a0a_90%)]"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-8 w-20 h-20 flex items-center justify-center rounded-full border border-gray-700">
            <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" /></svg>
          </div>
          <h1 className="font-display text-5xl md:text-7xl text-offwhite mb-4">CART IS <span className="text-red-glow">EMPTY.</span></h1>
          <p className="text-gray-400 mb-8">You have nothing to checkout right now.</p>
          <Link href="/shop" className="bg-red-main text-offwhite font-display tracking-widest px-8 py-4 hover:bg-red-glow transition-colors">SHOP THE COLLECTION</Link>
        </div>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="relative min-h-screen bg-bg pt-32 pb-20 px-6 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-[900px] h-[500px] bg-red-main/10 blur-[150px] rounded-full"></div>
          <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#0a0a0a_90%)]"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-8 w-20 h-20 flex items-center justify-center rounded-full border border-red-glow/40 bg-red-glow/10">
            <svg className="w-8 h-8 text-red-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          </div>
          <span className="text-sm font-bold tracking-[0.3em] text-gray-300 mb-2 uppercase">Order Received</span>
          <h1 className="font-display text-5xl md:text-7xl text-offwhite mb-6">THANK <span className="text-red-glow">YOU.</span></h1>
          <div className="mb-8 px-6 py-4 border border-gray-700 bg-surface/50">
            <span className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">Order Number</span>
            <span className="font-display text-2xl text-offwhite tracking-wider">{orderNumber}</span>
          </div>
          <p className="text-gray-400 mb-8 max-w-md">Thanks for your order. We'll confirm and deliver within 3-4 business days.</p>
          <div className="flex gap-4">
            <Link href="/shop" className="bg-red-main text-offwhite font-display tracking-widest px-8 py-3 hover:bg-red-glow transition-colors">CONTINUE SHOPPING</Link>
            <Link href="/" className="border border-gray-600 text-gray-300 font-display tracking-widest px-8 py-3 hover:border-red-glow hover:text-red-glow transition-colors">BACK TO HOME</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-bg pt-32 pb-20 px-6 md:px-16 overflow-hidden">
      
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-[900px] h-[500px] bg-red-main/10 blur-[150px] rounded-full"></div>
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#0a0a0a_90%)]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <Link href="/shop" className="inline-flex items-center gap-2 mb-10 text-sm font-bold tracking-widest text-gray-400 hover:text-red-glow transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg> BACK TO SHOP
        </Link>

        <div className="mb-12">
          <span className="text-sm font-bold tracking-[0.3em] text-gray-400 uppercase">Checkout</span>
          <h1 className="font-display text-5xl md:text-7xl text-offwhite mt-2">COMPLETE YOUR <span className="text-red-glow drop-shadow-[0_0_15px_rgba(220,20,60,0.4)]">ORDER.</span></h1>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 flex flex-col gap-10">

            {/* Contact Info */}
            <div>
              <h2 className="font-display text-2xl text-offwhite tracking-widest mb-6">CONTACT INFO</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">FULL NAME *</label>
                  <input type="text" value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} className={`w-full bg-bg border p-3 text-offwhite focus:outline-none transition rounded ${errors.fullName ? 'border-red-500' : 'border-gray-700 focus:border-red-glow'}`} placeholder="Your full name" />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">PHONE NUMBER *</label>
                  <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className={`w-full bg-bg border p-3 text-offwhite focus:outline-none transition rounded ${errors.phone ? 'border-red-500' : 'border-gray-700 focus:border-red-glow'}`} placeholder="01XXXXXXXXX" />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">EMAIL (OPTIONAL)</label>
                  <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full bg-bg border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition rounded" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">INSTAGRAM (OPTIONAL)</label>
                  <input type="text" value={form.instagram} onChange={e => setForm({...form, instagram: e.target.value})} className="w-full bg-bg border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition rounded" placeholder="@yourhandle" />
                </div>
              </div>
            </div>

            {/* Delivery Zone */}
            <div>
              <h2 className="font-display text-2xl text-offwhite tracking-widest mb-6">DELIVERY ZONE</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button type="button" onClick={() => handleZoneChange("inside")} className={`flex items-center gap-4 p-4 border text-left transition rounded-lg ${deliveryZone === "inside" ? "border-red-glow bg-red-glow/5 shadow-[0_0_20px_rgba(220,20,60,0.15)]" : "border-gray-700 hover:border-gray-500"}`}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${deliveryZone === "inside" ? "border-red-glow" : "border-gray-500"}`}>{deliveryZone === "inside" && <div className="w-2.5 h-2.5 rounded-full bg-red-glow" />}</div>
                  <div><span className="block font-bold tracking-widest text-offwhite text-sm mb-1">INSIDE DHAKA</span><span className="block text-xs text-gray-400">Delivery charge ৳{deliveryCharges.inside}</span></div>
                </button>
                <button type="button" onClick={() => handleZoneChange("outside")} className={`flex items-center gap-4 p-4 border text-left transition rounded-lg ${deliveryZone === "outside" ? "border-red-glow bg-red-glow/5 shadow-[0_0_20px_rgba(220,20,60,0.15)]" : "border-gray-700 hover:border-gray-500"}`}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${deliveryZone === "outside" ? "border-red-glow" : "border-gray-500"}`}>{deliveryZone === "outside" && <div className="w-2.5 h-2.5 rounded-full bg-red-glow" />}</div>
                  <div><span className="block font-bold tracking-widest text-offwhite text-sm mb-1">OUTSIDE DHAKA</span><span className="block text-xs text-gray-400">Delivery charge ৳{deliveryCharges.outside}</span></div>
                </button>
              </div>
            </div>

            {/* Address */}
            <div>
              <h2 className="font-display text-2xl text-offwhite tracking-widest mb-6">DELIVERY ADDRESS</h2>
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">DISTRICT *</label>
                    <select value={form.district} onChange={e => setForm({...form, district: e.target.value, subDistrict: ""})} className={`w-full bg-bg border p-3 text-offwhite outline-none transition appearance-none cursor-pointer rounded ${errors.district ? 'border-red-500' : 'border-gray-700 focus:border-red-glow'}`}>
                      <option value="" disabled>Select District</option>
                      {availableDistricts.map((dist: any) => (<option key={dist.id} value={dist.name}>{dist.name}</option>))}
                    </select>
                    {errors.district && <p className="text-red-500 text-xs mt-1">{errors.district}</p>}
                  </div>
                  <div>
                    <label className={`block text-xs font-bold tracking-widest mb-2 ${!form.district ? 'text-gray-600' : 'text-gray-400'}`}>SUB-DISTRICT *</label>
                    <select disabled={!form.district} value={form.subDistrict} onChange={e => setForm({...form, subDistrict: e.target.value})} className={`w-full bg-bg border p-3 outline-none transition appearance-none cursor-pointer rounded ${!form.district ? 'text-gray-600 cursor-not-allowed opacity-50 border-gray-700' : errors.subDistrict ? 'border-red-500 text-offwhite' : 'border-gray-700 text-offwhite focus:border-red-glow'}`}>
                      <option value="" disabled>Select Sub-District</option>
                      {availableSubDistricts.map((sub: string) => (<option key={sub} value={sub}>{sub}</option>))}
                    </select>
                    {errors.subDistrict && <p className="text-red-500 text-xs mt-1">{errors.subDistrict}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">DETAILED ADDRESS *</label>
                  <input type="text" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className={`w-full bg-bg border p-3 text-offwhite focus:outline-none transition rounded ${errors.address ? 'border-red-500' : 'border-gray-700 focus:border-red-glow'}`} placeholder="House / Road / Area" />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">ORDER NOTES (OPTIONAL)</label>
                  <textarea value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} rows={3} className="w-full bg-bg border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition resize-none rounded" placeholder="Any special instructions" />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div>
              <h2 className="font-display text-2xl text-offwhite tracking-widest mb-6">PAYMENT METHOD</h2>
              <div className="flex flex-col gap-4">
                <button type="button" className="flex items-center gap-4 p-4 border border-red-glow bg-red-glow/5 text-left transition rounded-lg">
                  <div className="w-5 h-5 rounded-full border-2 border-red-glow flex items-center justify-center"><div className="w-2.5 h-2.5 rounded-full bg-red-glow" /></div>
                  <div><span className="block font-bold tracking-widest text-offwhite text-sm mb-1">CASH ON DELIVERY</span><span className="block text-xs text-gray-400">Pay when you receive</span></div>
                </button>
                <button type="button" disabled className="flex items-center gap-4 p-4 border border-gray-800 text-left cursor-not-allowed opacity-50 rounded-lg">
                  <div className="w-5 h-5 rounded-full border-2 border-gray-700 flex items-center justify-center" />
                  <div><span className="block font-bold tracking-widest text-gray-500 text-sm mb-1">BKASH / NAGAD</span><span className="block text-xs text-gray-600">Coming Soon</span></div>
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 border border-red-main/30 bg-gradient-to-br from-[#0f0f0f] to-[#0a0a0a] p-6 md:p-8 rounded-lg shadow-[0_0_40px_rgba(220,20,60,0.1)]">
              <h2 className="font-display text-2xl text-offwhite tracking-widest mb-8">YOUR ORDER</h2>
              <div className="mb-6 pb-6 border-b border-gray-800 max-h-[300px] overflow-y-auto pr-2">
                {cart.map((item) => (
                  <div key={`${item.product.id}-${item.color || "default"}`} className="flex items-start justify-between gap-3 py-3">
                    <div className="flex-1">
                      <p className="font-bold text-sm text-offwhite">{item.product.name}</p>
                      {item.color && <p className="text-xs text-gray-500">Color: {item.color}</p>}
                      <p className="text-xs text-gray-400 mt-1">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-bold text-sm text-red-glow">৳ {item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center mb-4 text-sm"><span className="text-gray-400 tracking-widest">SUBTOTAL</span><span className="text-offwhite">৳ {cartTotal}</span></div>
              <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-800 text-sm"><span className="text-gray-400 tracking-widest">DELIVERY</span><span className="text-offwhite">৳ {deliveryCharge}</span></div>
              <div className="flex justify-between items-center mb-8"><span className="font-display text-xl text-offwhite tracking-widest">TOTAL</span><span className="font-display text-3xl text-red-glow drop-shadow-[0_0_10px_rgba(220,20,60,0.4)]">৳ {total}</span></div>
              <button type="submit" disabled={sending} className="w-full bg-gradient-to-r from-red-main to-red-glow text-offwhite font-display tracking-widest py-4 hover:opacity-90 transition-all disabled:opacity-50 rounded-lg shadow-[0_0_20px_rgba(220,20,60,0.3)]">{sending ? "PLACING ORDER..." : "PLACE ORDER"}</button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}