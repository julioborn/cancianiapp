import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/data/catalog";
import { PageHeader } from "@/components/layout/page-header";
import { SearchBar } from "@/components/layout/search-bar";
import { CartSummaryBar } from "@/components/catalog/cart-summary-bar";
import { BottomNav } from "@/components/layout/bottom-nav";
import { ProductDetailView } from "@/components/catalog/product-detail-view";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="flex min-h-dvh flex-col bg-cream-100">
      <header className="flex flex-col gap-4 px-5 pt-6 pb-4">
        <SearchBar />
        <PageHeader title="Detalle del corte" backHref="/" />
      </header>

      <main className="flex-1 px-5 pb-4">
        <ProductDetailView product={product} />
      </main>

      <CartSummaryBar />
      <BottomNav />
    </div>
  );
}
