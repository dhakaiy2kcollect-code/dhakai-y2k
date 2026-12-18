"use client";

import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { deleteImageFromStorage } from "@/lib/deleteImage";

type Category = {
  id: string;
  name: string;
  slug: string;
  image?: string | null;
  show_on_home: boolean;
  order_index: number;
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [orderIndex, setOrderIndex] = useState<number>(0);
  const [showOnHome, setShowOnHome] = useState(true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchCategories = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("order_index", { ascending: true });
    if (error) setErrorMsg(error.message || "Failed to load categories");
    else if (data) setCategories(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      // আগের preview URL revoke করো
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    setErrorMsg("");
    setUploading(true);

    try {
      let imageUrl = previewUrl || null;

      if (imageFile) {
        const resizedBlob = await resizeImage(imageFile);
        const fileName = `cat-${Date.now()}.jpg`;
        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(fileName, resizedBlob, { contentType: "image/jpeg" });

        if (uploadError) {
          throw new Error(uploadError.message || "Image upload failed");
        }

        const { data: { publicUrl } } = supabase.storage
          .from("product-images")
          .getPublicUrl(fileName);

        imageUrl = publicUrl;
      }

      const slug = name.toLowerCase().replace(/\s+/g, "-");

      if (isEditing && editId) {
        const { error } = await supabase.from("categories").update({
          name, slug, image: imageUrl, show_on_home: showOnHome, order_index: orderIndex
        }).eq("id", editId);
        if (error) throw new Error(error.message || "Update failed");
      } else {
        const { error } = await supabase.from("categories").insert({
          name, slug, image: imageUrl, show_on_home: showOnHome, order_index: orderIndex
        });
        if (error) throw new Error(error.message || "Insert failed");
      }

      resetForm();
      fetchCategories();
    } catch (err: any) {
      // ✅ undefined না দেখিয়ে আসল error message দেখাও
      setErrorMsg("Error: " + (err?.message || String(err) || "Unknown error"));
    } finally {
      setUploading(false);
    }
  };

  const handleEditClick = (cat: Category) => {
    setIsEditing(true);
    setEditId(cat.id);
    setName(cat.name);
    setOrderIndex(cat.order_index);
    setShowOnHome(cat.show_on_home);
    setPreviewUrl(cat.image || null);
    setImageFile(null);
    setErrorMsg("");
  };

  const resetForm = () => {
    setIsEditing(false);
    setEditId(null);
    setName("");
    setOrderIndex(categories.length + 1);
    setShowOnHome(true);
    setImageFile(null);
    setPreviewUrl(null);
    setErrorMsg("");
  };

  const handleDelete = async (id: string, imageUrl?: string) => {
    if (!confirm("Delete this category?")) return;
    if (imageUrl) await deleteImageFromStorage(imageUrl);
    await supabase.from("categories").delete().eq("id", id);
    fetchCategories();
  };

  return (
    <div className="w-full">
      <h1 className="font-display text-3xl md:text-4xl text-offwhite mb-8">
        {isEditing ? "EDIT" : "ADD"} <span className="text-red-glow">CATEGORY</span>
      </h1>

      <form onSubmit={handleSubmit} className="bg-[#0a0a0a] border border-gray-800 p-4 md:p-6 mb-10 space-y-6 w-full max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div>
            <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">CATEGORY NAME *</label>
            <input
              type="text" value={name} onChange={(e) => setName(e.target.value)} required
              className="w-full bg-transparent border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">ORDER INDEX</label>
            <input
              type="number" value={orderIndex} onChange={(e) => setOrderIndex(parseInt(e.target.value))} required
              className="w-full bg-transparent border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition text-sm"
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2">IMAGE</label>
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full border border-gray-700 px-4 py-3 text-xs text-gray-300 hover:text-offwhite hover:border-red-glow transition flex items-center justify-center gap-2">
              {imageFile ? "CHANGE IMAGE" : "UPLOAD IMAGE"}
            </button>
            {previewUrl && (
              <div className="mt-4 relative w-16 h-16 border border-gray-700 group">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // ভাঙা ছবি হলে লুকিয়ে ফেলো
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (previewUrl && previewUrl.startsWith("blob:")) {
                      URL.revokeObjectURL(previewUrl);
                    }
                    setImageFile(null);
                    setPreviewUrl(null);
                  }}
                  className="absolute -top-2 -right-2 bg-red-main text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
                >
                  ✕
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border border-gray-800 p-3 bg-surface/20">
            <label className="text-xs font-bold tracking-widest text-gray-400">SHOW ON HOME</label>
            <button
              type="button" onClick={() => setShowOnHome(!showOnHome)}
              className={`px-4 py-1 text-xs rounded-full transition ${showOnHome ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"}`}
            >
              {showOnHome ? "VISIBLE" : "HIDDEN"}
            </button>
          </div>
        </div>

        {errorMsg && <p className="text-red-500 text-sm">{errorMsg}</p>}

        <div className="flex flex-col gap-3">
          <button type="submit" disabled={uploading} className="w-full bg-red-main text-offwhite font-display tracking-widest py-3 hover:bg-red-glow transition disabled:opacity-50">
            {uploading ? "SAVING..." : isEditing ? "UPDATE CATEGORY" : "ADD CATEGORY"}
          </button>
          {isEditing && (
            <button type="button" onClick={resetForm} className="w-full border border-gray-700 text-gray-400 font-display tracking-widest py-3 hover:text-offwhite hover:border-gray-500 transition">
              CANCEL EDIT
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : (
        <>
          {/* Mobile View */}
          <div className="block md:hidden space-y-4">
            {categories.map((cat) => (
              <div key={cat.id} className="bg-[#0a0a0a] border border-gray-800 p-4 flex gap-4">
                <div className="w-16 h-16 bg-surface flex-shrink-0 flex items-center justify-center border border-gray-700">
                  {cat.image ? <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" onError={(e) => (e.target as HTMLImageElement).style.display = "none"} /> : <span className="text-[10px] text-gray-500">No Img</span>}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-offwhite">{cat.name}</h3>
                  <p className="text-xs text-gray-500">Slug: {cat.slug}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-gray-400">Order: {cat.order_index}</span>
                    <span className={`px-2 py-0.5 text-[10px] rounded-full ${cat.show_on_home ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"}`}>
                      {cat.show_on_home ? "VISIBLE" : "HIDDEN"}
                    </span>
                  </div>
                  <div className="flex gap-4 mt-3">
                    <button onClick={() => handleEditClick(cat)} className="text-blue-400 text-xs hover:underline">Edit</button>
                    <button onClick={() => handleDelete(cat.id, cat.image || undefined)} className="text-red-500 text-xs hover:underline">Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop View */}
          <div className="hidden md:block bg-[#0a0a0a] border border-gray-800 overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-400">
              <thead className="bg-[#0f0f0f] text-xs uppercase tracking-widest text-gray-500 border-b border-gray-800">
                <tr>
                  <th className="px-6 py-4">Image</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Slug</th>
                  <th className="px-6 py-4">Order</th>
                  <th className="px-6 py-4">Home</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-surface/30 transition">
                    <td className="px-6 py-4">
                      {cat.image ? (
                        <img src={cat.image} alt={cat.name} className="w-10 h-10 object-cover rounded" onError={(e) => (e.target as HTMLImageElement).style.display = "none"} />
                      ) : (
                        <div className="w-10 h-10 bg-surface border border-gray-700 rounded flex items-center justify-center text-[10px]">No Img</div>
                      )}
                    </td>
                    <td className="px-6 py-4 font-bold text-offwhite">{cat.name}</td>
                    <td className="px-6 py-4">{cat.slug}</td>
                    <td className="px-6 py-4">{cat.order_index}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 text-xs rounded-full ${cat.show_on_home ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"}`}>
                        {cat.show_on_home ? "YES" : "NO"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button onClick={() => handleEditClick(cat)} className="text-blue-400 hover:underline">Edit</button>
                      <button onClick={() => handleDelete(cat.id, cat.image || undefined)} className="text-red-500 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}