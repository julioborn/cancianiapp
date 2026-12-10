import { getHeaderLocation } from "@/lib/data/checkout";
import { LocationPill } from "@/components/layout/location-pill";
import { CartButton } from "@/components/layout/cart-button";
import { SearchBar } from "@/components/layout/search-bar";
import { PageHeader } from "@/components/layout/page-header";
import { CheckoutSteps } from "@/components/layout/checkout-steps";
import { BottomNav } from "@/components/layout/bottom-nav";
import { CartList } from "@/components/cart/cart-list";

export default async function CartPage() {
  const location = await getHeaderLocation();

  return (
    <div className="flex min-h-dvh flex-col bg-cream-100">
      <header className="flex flex-col gap-4 px-5 pt-6 pb-4">
        <div className="flex justify-end">
          <div className="flex items-center gap-4">
            <LocationPill street={location.street} city={location.city} tone="onLight" />
            <CartButton tone="light" />
          </div>
        </div>
        <SearchBar />
        <PageHeader title="Tu pedido" backHref="/" />
        <CheckoutSteps current="pedido" />
      </header>

      <main className="flex-1 px-5 pb-4">
        <CartList />
      </main>

      <BottomNav />
    </div>
  );
}
