import Link from "next/link";
import { getCategories, getFeaturedProducts } from "@/lib/data/catalog";
import { getHeaderLocation } from "@/lib/data/checkout";
import { BrandWordmark } from "@/components/brand/brand-wordmark";
import { CancianiWordmark } from "@/components/brand/canciani-wordmark";
import { LocationPill } from "@/components/layout/location-pill";
import { CartButton } from "@/components/layout/cart-button";
import { SearchBar } from "@/components/layout/search-bar";
import { CategoryChips } from "@/components/catalog/category-chips";
import { ProductCard } from "@/components/catalog/product-card";
import { BottomNav } from "@/components/layout/bottom-nav";

export default async function HomePage() {
  const [categories, featured, location] = await Promise.all([
    getCategories(),
    getFeaturedProducts(),
    getHeaderLocation(),
  ]);

  return (
    <div className="flex min-h-dvh flex-col bg-wine-800">
      <header className="flex flex-col gap-4 px-5 pt-6 pb-4">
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

      <main className="flex-1 pb-10">
        {/* Oculto a pedido — retomar más adelante.
        <section className="mx-5 overflow-hidden rounded-2xl bg-wine-gradient px-6 py-8">
          <p className="text-sm font-medium text-cream-100/80">Tradición que se comparte</p>
          <h1 className="mt-1 font-display text-4xl leading-[0.95] font-bold text-cream-100">
            Del campo
            <br />
            <span className="text-gold-500">a tu mesa</span>
          </h1>
          <p className="mt-4 max-w-xs text-sm text-cream-100/70">
            Cortes elegidos con cuidado para disfrutar en casa
          </p>
        </section>
        */}

        <section className="mt-8 px-5">
          <h2 className="font-display text-xl font-bold text-cream-100">Elegí por categoría</h2>
          <div className="mt-4">
            <CategoryChips categories={categories} />
          </div>
        </section>

        <section className="mt-8 rounded-t-3xl bg-cream-100 px-5 pt-8 pb-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-wine-950">Los más elegidos</h2>
            <Link
              href={`/categoria/${categories[0]?.slug ?? ""}`}
              className="tap-feedback text-sm font-semibold text-gold-600"
            >
              Ver todo
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="bg-cream-100 px-5 pb-2">
          <Link
            href="/nosotros"
            className="tap-feedback flex flex-col items-start justify-end overflow-hidden rounded-2xl bg-wine-gradient px-6 py-10"
          >
            <CancianiWordmark className="h-7 text-gold-500" />
            <span className="mt-2 text-sm text-cream-100/80">
              Conocé la historia detrás de cada corte →
            </span>
          </Link>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
