"use client";

import { useState, useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function ProductForm({ productId }: { productId?: string }) {
  const router = useRouter();
  const isEditing = !!productId;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name: "", price: "", old_price: "", category: "",
    description: "", details: "", colors: "",
    stock_status: "limited",
  });

  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [categories, setCategories] = useState<{ name: string }[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      const { data } = await supabase.from("categories").select("name");
      if (data) setCategories(data);
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    if (isEditing) {
      const fetchProduct = async () => {
        const { data } = await supabase.from("products").select("*").eq("id", productId).single();
        if (data) {
          setForm({
            name: data.name || "",
            price: data.price?.toString() || "",
            old_price: data.old_price?.toString() || "",
            category: data.category || "",
            description: data.description || "",
            details: data.details?.join(", ") || "",
            colors: data.colors?.join(", ") || "",
            stock_status: data.stock_status || "limited",
          });
          setImages(data.images || []);
        }
      };
      fetchProduct();
    }
  }, [productId, isEditing]);

  const resizeImage = (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const MAX = 800;
          let width = img.width, height = img.height;
          if (width > height) {
            if (width > MAX) { height *= MAX / width; width = MAX; }
          } else {
            if (height > MAX) { width *= MAX / height; height = MAX; }
          }
          canvas.width = width;
          canvas.height = height;
          canvas.getContext("2d")?.drawImage(img, 0, 0, width, height);
          canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Blob failed")), "image/jpeg", 0.7);
        };
        img.onerror = reject;
      };
      reader.onerror = reject;
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setMessage("Optimizing & Uploading images...");

    const newImages: string[] = [];
    for (let i = 0; i < files.length; i++) {
      try {
        const resizedBlob = await resizeImage(files[i]);
        const fileName = `prod-${Date.now()}-${Math.random().toString(36).substring(2)}.jpg`;
        const { error } = await supabase.storage
          .from("product-images")
          .upload(fileName, resizedBlob, { contentType: "image/jpeg" });

        if (!error) {
          const { data: { publicUrl } } = supabase.storage
            .from("product-images")
            .getPublicUrl(fileName);
          newImages.push(publicUrl);
        }
      } catch (err) {
        console.error("Image upload failed:", err);
      }
    }

    setImages((prev) => [...prev, ...newImages]);
    setUploading(false);
    setMessage("");
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const productData = {
      name: form.name,
      price: parseInt(form.price),
      old_price: form.old_price ? parseInt(form.old_price) : null,
      category: form.category.toLowerCase(),
      stock: form.stock_status === "outofstock" ? 0 : 10,
      stock_status: form.stock_status,
      description: form.description,
      details: form.details.split(",").map((d) => d.trim()).filter(Boolean),
      colors: form.colors.split(",").map((c) => c.trim()).filter(Boolean),
      images: images,
      image: images[0] || "",
    };

    if (isEditing) {
      const { error } = await supabase.from("products").update(productData).eq("id", productId);
      if (error) setMessage("Error: " + error.message);
      else {
        setMessage("Product updated!");
        setTimeout(() => router.push("/admin/dashboard/products"), 1500);
      }
    } else {
      const { error } = await supabase.from("products").insert(productData);
      if (error) setMessage("Error: " + error.message);
      else {
        setMessage("Product added!");
        setForm({ name: "", price: "", old_price: "", category: "", description: "", details: "", colors: "", stock_status: "limited" });
        setImages([]);
      }
    }
    setLoading(false);
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-[#0a0a0a] border border-gray-800 p-6 md:p-8">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">PRODUCT NAME *</label>
          <input required type="text" value={form.name} onChange={(e) => updateField("name", e.target.value)} className="w-full bg-transparent border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition" />
        </div>
        <div>
          <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">CATEGORY *</label>
          <select required value={form.category} onChange={(e) => updateField("category", e.target.value)} className="w-full bg-bg border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition">
            <option value="">Select Category</option>
            {categories.map((cat) => (<option key={cat.name} value={cat.name}>{cat.name}</option>))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">PRICE (৳) *</label>
          <input required type="number" value={form.price} onChange={(e) => updateField("price", e.target.value)} className="w-full bg-transparent border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition" />
        </div>
        <div>
          <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">OLD PRICE (৳)</label>
          <input type="number" value={form.old_price} onChange={(e) => updateField("old_price", e.target.value)} className="w-full bg-transparent border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition" placeholder="Optional" />
        </div>
      </div>

      {/* Stock Status — ৩টি অপশন */}
      <div>
        <label className="block text-xs font-bold tracking-widest text-gray-400 mb-3">STOCK STATUS *</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { value: "limited", label: "Limited Stock", desc: "Website e LIMITED STOCK" },
            { value: "prebooking", label: "Pre Booking", desc: "2 weeks lagbe ashte" },
            { value: "outofstock", label: "Out of Stock", desc: "Website e OUT OF STOCK" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => updateField("stock_status", opt.value)}
              className={`p-3 border rounded-lg text-left transition ${
                form.stock_status === opt.value
                  ? "border-red-glow bg-red-glow/10 text-offwhite"
                  : "border-gray-700 text-gray-400 hover:border-gray-500"
              }`}
            >
              <span className="block text-sm font-bold">{opt.label}</span>
              <span className="block text-[10px] text-gray-500 mt-1">{opt.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">DESCRIPTION *</label>
        <textarea required value={form.description} onChange={(e) => updateField("description", e.target.value)} rows={3} className="w-full bg-transparent border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition resize-none" />
      </div>

      <div>
        <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">DETAILS (Comma separated)</label>
        <input type="text" value={form.details} onChange={(e) => updateField("details", e.target.value)} className="w-full bg-transparent border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition" placeholder="e.g. Metal Frame, UV Protection" />
      </div>

      <div>
        <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">COLORS (Comma separated)</label>
        <input
          type="text"
          value={form.colors}
          onChange={(e) => updateField("colors", e.target.value)}
          className="w-full bg-transparent border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition"
          placeholder="e.g. Silver, Gold, Black"
        />
      </div>

      <div className="border border-gray-800 p-4 bg-surface/20">
        <label className="block text-xs font-bold tracking-widest text-gray-400 mb-4">PRODUCT IMAGES (AUTO OPTIMIZED)</label>

        {images.length > 0 && (
          <div className="flex flex-wrap gap-4 mb-4">
            {images.map((img, i) => (
              <div key={i} className="relative w-20 h-20 border border-gray-700 group">
                <img src={img} alt={`Preview ${i}`} className="w-full h-full object-cover" />
                <button type="button" onClick={() => removeImage(i)} className="absolute -top-2 -right-2 bg-red-main text-white rounded-full w-5 h-5 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition">×</button>
              </div>
            ))}
          </div>
        )}

        <input type="file" multiple accept="image/*" ref={fileInputRef} onChange={handleImageUpload} className="hidden" />
        <button type="button" onClick={() => fileInputRef.current?.click()} disabled={uploading} className="border border-gray-700 px-6 py-2 text-sm text-gray-300 hover:text-offwhite hover:border-red-glow transition flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
          {uploading ? "OPTIMIZING..." : "UPLOAD IMAGES"}
        </button>
      </div>

      {message && (
        <p className={`text-sm ${message.includes("Error") ? "text-red-500" : "text-green-500"}`}>{message}</p>
      )}

      <div className="flex gap-4">
        <button type="submit" disabled={loading || uploading} className="flex-1 bg-red-main text-offwhite font-display tracking-widest py-3 hover:bg-red-glow transition-colors disabled:opacity-50">
          {loading ? "SAVING..." : isEditing ? "UPDATE PRODUCT" : "ADD PRODUCT"}
        </button>
        <button type="button" onClick={() => router.push("/admin/dashboard/products")} className="flex-1 border border-gray-700 text-gray-400 font-display tracking-widest py-3 hover:text-offwhite hover:border-gray-500 transition-colors">
          CANCEL
        </button>
      </div>
    </form>
  );
}