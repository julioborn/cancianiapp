import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/layout/page-header";
import { SearchBar } from "@/components/layout/search-bar";
import { ProductCard } from "@/components/catalog/product-card";
import { CartSummaryBar } from "@/components/catalog/cart-summary-bar";
import { BottomNav } from "@/components/layout/bottom-nav";
import type { CatalogProduct } from "@/lib/data/catalog";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const products = q ? await searchProducts(q) : [];

  return (
    <div className="flex min-h-dvh flex-col bg-cream-100">
      <header className="flex flex-col gap-4 px-5 pt-6 pb-4">
        <SearchBar defaultValue={q} />
        <PageHeader title={q ? `Resultados para "${q}"` : "Buscar"} backHref="/" />
      </header>

      <main className="flex-1 px-5 pb-4">
        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {q && products.length === 0 && (
          <p className="mt-10 text-center text-sm text-wine-950/50">
            No encontramos cortes para &quot;{q}&quot;.
          </p>
        )}
      </main>

      <CartSummaryBar />
      <BottomNav />
    </div>
  );
}

async function searchProducts(q: string): Promise<CatalogProduct[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "id, slug, name, short_description, price_per_kg, is_traceable, is_featured, product_images(url, sort_order)",
    )
    .eq("is_active", true)
    .ilike("name", `%${q}%`)
    .limit(20);

  if (error) throw error;
  return data.map((row) => {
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
  });
}
