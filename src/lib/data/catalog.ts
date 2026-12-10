import { createClient } from "@/lib/supabase/server";

export interface CatalogCategory {
  id: string;
  slug: string;
  name: string;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  shortDescription: string | null;
  pricePerKg: number;
  isTraceable: boolean;
  isFeatured: boolean;
  imageUrl: string | null;
}

export interface ProductDetail extends CatalogProduct {
  description: string | null;
  minWeightKg: number;
  maxWeightKg: number;
  stepWeightKg: number;
  images: string[];
  cutTags: string[];
}

function toCatalogProduct(row: {
  id: string;
  slug: string;
  name: string;
  short_description: string | null;
  price_per_kg: number;
  is_traceable: boolean;
  is_featured: boolean;
  product_images: { url: string; sort_order: number }[] | null;
}): CatalogProduct {
  const images = [...(row.product_images ?? [])].sort((a, b) => a.sort_order - b.sort_order);
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortDescription: row.short_description,
    pricePerKg: Number(row.price_per_kg),
    isTraceable: row.is_traceable,
    isFeatured: row.is_featured,
    imageUrl: images[0]?.url ?? null,
  };
}

export async function getCategories(): Promise<CatalogCategory[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, slug, name")
    .eq("is_active", true)
    .order("sort_order");

  if (error) throw error;
  return data;
}

export async function getFeaturedProducts(limit = 6): Promise<CatalogProduct[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "id, slug, name, short_description, price_per_kg, is_traceable, is_featured, product_images(url, sort_order)",
    )
    .eq("is_active", true)
    .eq("is_featured", true)
    .order("sort_order")
    .limit(limit);

  if (error) throw error;
  return data.map(toCatalogProduct);
}

export async function getProductsByCategory(
  categorySlug: string,
  cutTagSlug?: string,
): Promise<CatalogProduct[]> {
  const supabase = await createClient();

  const { data: category, error: categoryError } = await supabase
    .from("categories")
    .select("id")
    .eq("slug", categorySlug)
    .single();
  if (categoryError) throw categoryError;

  let productIdFilter: string[] | null = null;
  if (cutTagSlug) {
    const { data: tag, error: tagError } = await supabase
      .from("cut_tags")
      .select("id")
      .eq("slug", cutTagSlug)
      .single();
    if (tagError) throw tagError;

    const { data: links, error: linksError } = await supabase
      .from("product_cut_tags")
      .select("product_id")
      .eq("cut_tag_id", tag.id);
    if (linksError) throw linksError;
    productIdFilter = links.map((l) => l.product_id);
  }

  let query = supabase
    .from("products")
    .select(
      "id, slug, name, short_description, price_per_kg, is_traceable, is_featured, product_images(url, sort_order)",
    )
    .eq("is_active", true)
    .eq("category_id", category.id)
    .order("sort_order");

  if (productIdFilter) {
    if (productIdFilter.length === 0) return [];
    query = query.in("id", productIdFilter);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data.map(toCatalogProduct);
}

export async function searchProducts(searchQuery: string): Promise<CatalogProduct[]> {
  const supabase = await createClient();

  // Accent-insensitive match (so "vacio" finds "Vacío") via a SQL function —
  // ilike alone treats accented and plain letters as different characters.
  const { data: matches, error: matchError } = await supabase.rpc("search_products", {
    search_query: searchQuery,
  });
  if (matchError) throw matchError;
  if (matches.length === 0) return [];

  const { data, error } = await supabase
    .from("products")
    .select(
      "id, slug, name, short_description, price_per_kg, is_traceable, is_featured, product_images(url, sort_order)",
    )
    .eq("is_active", true)
    .in(
      "id",
      matches.map((m) => m.id),
    );

  if (error) throw error;
  return data.map(toCatalogProduct);
}

export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      `id, slug, name, short_description, description, price_per_kg, is_traceable, is_featured,
       min_weight_kg, max_weight_kg, step_weight_kg,
       product_images(url, sort_order),
       product_cut_tags(cut_tags(name))`,
    )
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  const base = toCatalogProduct(data);
  const images = [...(data.product_images ?? [])]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((i) => i.url);

  return {
    ...base,
    description: data.description,
    minWeightKg: Number(data.min_weight_kg),
    maxWeightKg: Number(data.max_weight_kg),
    stepWeightKg: Number(data.step_weight_kg),
    images,
    cutTags: (data.product_cut_tags ?? []).map((t) => t.cut_tags.name),
  };
}
