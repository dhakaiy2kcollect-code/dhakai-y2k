import { supabase } from "./supabase";
import { cacheLife } from "next/cache";

export type Product = {
  id: string;
  name: string;
  price: number;
  old_price?: number | null;
  category: string;
  image?: string | null;
  images?: string[] | null;
  stock: number;
  description?: string | null;
  details?: string[] | null;
  colors?: string[] | null;
  stock_status?: string | null;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  image?: string | null;
  show_on_home: boolean;
  order_index: number;
};

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("seconds");

  const { data, error } = await supabase
    .from("products")
    .select("id, name, price, old_price, category, image, images, stock, description, details, colors, stock_status");

  if (error) {
    console.error("❌ Error fetching products:", error.message);
    return [];
  }
  return data || [];
}

export async function getProductById(id: string): Promise<Product | null> {
  "use cache";
  cacheLife("seconds");

  const { data, error } = await supabase
    .from("products")
    .select("id, name, price, old_price, category, image, images, stock, description, details, colors, stock_status")
    .eq("id", id)
    .single();

  if (error) {
    console.error("❌ Error fetching product:", error.message);
    return null;
  }
  return data;
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("seconds");

  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, image, show_on_home, order_index")
    .order("order_index", { ascending: true });

  if (error) {
    console.error("❌ Error fetching categories:", error.message);
    return [];
  }
  return data || [];
}

export async function getSettings(): Promise<Record<string, string>> {
  "use cache";
  cacheLife("seconds");

  const { data, error } = await supabase
    .from("site_settings")
    .select("key, value");

  if (error) {
    console.error("❌ Error fetching settings:", error.message);
    return {};
  }

  const settingsObj: Record<string, string> = {};
  data?.forEach((item) => {
    settingsObj[item.key] = item.value;
  });
  return settingsObj;
}