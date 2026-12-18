import { supabase } from "./supabase";

export async function deleteImageFromStorage(imageUrl: string) {
  if (!imageUrl) return;

  try {
    const url = new URL(imageUrl);
    const pathParts = url.pathname.split("/");
    const fileName = decodeURIComponent(pathParts[pathParts.length - 1]);

    if (!fileName) return;

    const { error } = await supabase.storage
      .from("product-images")
      .remove([fileName]);

    if (error) {
      console.error("Image delete failed:", error.message);
    } else {
      console.log("✅ Image deleted:", fileName);
    }
  } catch (err) {
    console.error("Invalid image URL:", err);
  }
}