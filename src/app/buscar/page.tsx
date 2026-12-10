import { searchProducts } from "@/lib/data/catalog";
import { PageHeader } from "@/components/layout/page-header";
import { SearchBar } from "@/components/layout/search-bar";
import { ProductCard } from "@/components/catalog/product-card";
import { CartSummaryBar } from "@/components/catalog/cart-summary-bar";
import { BottomNav } from "@/components/layout/bottom-nav";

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
