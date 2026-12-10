import { getDeliverySlots, getStoreLocations, getUserAddresses } from "@/lib/data/checkout";
import { PageHeader } from "@/components/layout/page-header";
import { SearchBar } from "@/components/layout/search-bar";
import { CheckoutSteps } from "@/components/layout/checkout-steps";
import { BottomNav } from "@/components/layout/bottom-nav";
import { DeliveryForm } from "@/components/checkout/delivery-form";

export default async function DeliveryPage() {
  const [addresses, storeLocations, deliverySlots, pickupSlots] = await Promise.all([
    getUserAddresses(),
    getStoreLocations(),
    getDeliverySlots("delivery"),
    getDeliverySlots("pickup"),
  ]);

  return (
    <div className="flex min-h-dvh flex-col bg-cream-100">
      <header className="flex flex-col gap-4 px-5 pt-6 pb-4">
        <SearchBar />
        <PageHeader title="Entrega y pago" backHref="/carrito" />
        <CheckoutSteps current="entrega" />
      </header>

      <main className="flex-1 px-5 pb-4">
        <DeliveryForm
          addresses={addresses}
          storeLocations={storeLocations}
          deliverySlots={deliverySlots}
          pickupSlots={pickupSlots}
        />
      </main>

      <BottomNav />
    </div>
  );
}
