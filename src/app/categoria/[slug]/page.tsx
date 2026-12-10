import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategories, getProductsByCategory } from "@/lib/data/catalog";
import { getHeaderLocation } from "@/lib/data/checkout";
import { createClient } from "@/lib/supabase/server";
import { BrandWordmark } from "@/components/brand/brand-wordmark";
import { LocationPill } from "@/components/layout/location-pill";
import { CartButton } from "@/components/layout/cart-button";
import { SearchBar } from "@/components/layout/search-bar";
import { CutTagFilter } from "@/components/catalog/cut-tag-filter";
import { ProductCard } from "@/components/catalog/product-card";
import { CartSummaryBar } from "@/components/catalog/cart-summary-bar";
import { BottomNav } from "@/components/layout/bottom-nav";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tag?: string }>;
}) {
  const { slug } = await params;
  const { tag } = await searchParams;

  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const [products, location, cutTags] = await Promise.all([
    getProductsByCategory(slug, tag),
    getHeaderLocation(),
    getCutTagsFor(slug),
  ]);

  const otherCategories = categories.filter((c) => c.slug !== slug);

  return (
    <div className="flex min-h-dvh flex-col bg-cream-100">
      <header className="flex flex-col gap-4 bg-wine-800 px-5 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <BrandWordmark className="text-cream-100" />
          <div className="flex items-center gap-4">
            <LocationPill street={location.street} city={location.city} />
            <span className="rounded-full bg-cream-100 p-2">
              <CartButton />
            </span>
          </div>
        </div>
        <SearchBar />
      </header>

      <main className="flex-1 px-5 pt-6 pb-4">
        <div className="flex items-baseline justify-between">
          <h1 className="font-display text-2xl font-bold text-wine-950">{category.name}</h1>
          <nav className="flex items-center gap-4 text-sm font-medium text-wine-950/60">
            {otherCategories.map((c) => (
              <Link key={c.slug} href={`/categoria/${c.slug}`}>
                {c.name}
              </Link>
            ))}
            <Link href={`/categoria/${slug}`} className="text-gold-600">
              Ver todo
            </Link>
          </nav>
        </div>

        {cutTags.length > 0 && (
          <div className="mt-4">
            <CutTagFilter categorySlug={slug} tags={cutTags} activeTag={tag} />
          </div>
        )}

        <div className="mt-5 grid grid-cols-2 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {products.length === 0 && (
          <p className="mt-10 text-center text-sm text-wine-950/50">
            Todavía no hay cortes cargados en esta categoría.
          </p>
        )}
      </main>

      <CartSummaryBar />
      <BottomNav />
    </div>
  );
}

async function getCutTagsFor(categorySlug: string) {
  if (categorySlug !== "carnes") return [];
  const supabase = await createClient();
  const { data, error } = await supabase.from("cut_tags").select("slug, name");
  if (error) throw error;
  return data;
}
