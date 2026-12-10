"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCheckoutStore } from "@/lib/checkout-store";
import { cartTotal, useCartStore } from "@/lib/cart-store";
import { formatCurrency } from "@/lib/utils";
import { createAddress } from "@/lib/actions/addresses";
import type { AddressOption, DeliverySlotOption, StoreLocationOption } from "@/lib/data/checkout";
import type { PaymentMethod } from "@/lib/supabase/types";

export function DeliveryForm({
  addresses,
  storeLocations,
  deliverySlots,
  pickupSlots,
}: {
  addresses: AddressOption[];
  storeLocations: StoreLocationOption[];
  deliverySlots: DeliverySlotOption[];
  pickupSlots: DeliverySlotOption[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const checkout = useCheckoutStore();
  const items = useCartStore((s) => s.items);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const total = hydrated ? cartTotal(items) : 0;

  const [fulfillmentType, setFulfillmentType] = useState<"delivery" | "pickup">(
    checkout.fulfillmentType ?? "delivery",
  );
  const [addressId, setAddressId] = useState(
    checkout.addressId ?? addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id ?? null,
  );
  const [storeLocationId, setStoreLocationId] = useState(
    checkout.storeLocationId ?? storeLocations[0]?.id ?? null,
  );
  const [slotId, setSlotId] = useState<string | null>(checkout.deliverySlotId);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(
    checkout.paymentMethod,
  );
  const [newAddress, setNewAddress] = useState({ street: "", city: "", province: "" });
  const [showNewAddressForm, setShowNewAddressForm] = useState(addresses.length === 0);

  const slots = fulfillmentType === "delivery" ? deliverySlots : pickupSlots;
  const selectedAddress = addresses.find((a) => a.id === addressId);

  const canContinue =
    !!slotId &&
    !!paymentMethod &&
    (fulfillmentType === "delivery" ? !!addressId : !!storeLocationId);

  function handleContinue() {
    checkout.setFulfillment(fulfillmentType);
    if (fulfillmentType === "delivery" && addressId) checkout.setAddress(addressId);
    if (fulfillmentType === "pickup" && storeLocationId) checkout.setStoreLocation(storeLocationId);
    if (slotId) checkout.setSlot(slotId);
    if (paymentMethod) checkout.setPaymentMethod(paymentMethod);
    router.push("/revisar");
  }

  function handleSaveAddress() {
    if (!newAddress.street || !newAddress.city || !newAddress.province) return;
    startTransition(async () => {
      const result = await createAddress(newAddress);
      setAddressId(result.id);
      setShowNewAddressForm(false);
      router.refresh();
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-3">
        {(["delivery", "pickup"] as const).map((type) => (
          <button
            key={type}
            onClick={() => {
              setFulfillmentType(type);
              setSlotId(null);
            }}
            className={cn(
              "tap-feedback flex-1 rounded-full py-3 text-sm font-semibold",
              fulfillmentType === type ? "bg-gold-500 text-wine-950" : "bg-wine-950 text-cream-100",
            )}
          >
            {type === "delivery" ? "Delivery" : "Retiro en local"}
          </button>
        ))}
      </div>

      <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-cream-200">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(45,7,28,0.04)_0,rgba(45,7,28,0.04)_2px,transparent_2px,transparent_14px)]" />
        <MapPin className="relative z-10 size-8 text-wine-800" />
      </div>

      {fulfillmentType === "delivery" ? (
        <section>
          <h2 className="font-display text-lg font-bold text-wine-950">Hora y lugar</h2>
          {showNewAddressForm ? (
            <div className="mt-3 flex flex-col gap-2">
              <input
                placeholder="Calle y número"
                value={newAddress.street}
                onChange={(e) => setNewAddress((a) => ({ ...a, street: e.target.value }))}
                className="h-12 rounded-full bg-cream-200 px-4 text-sm outline-none"
              />
              <div className="flex gap-2">
                <input
                  placeholder="Ciudad"
                  value={newAddress.city}
                  onChange={(e) => setNewAddress((a) => ({ ...a, city: e.target.value }))}
                  className="h-12 min-w-0 flex-1 rounded-full bg-cream-200 px-4 text-sm outline-none"
                />
                <input
                  placeholder="Provincia"
                  value={newAddress.province}
                  onChange={(e) => setNewAddress((a) => ({ ...a, province: e.target.value }))}
                  className="h-12 min-w-0 flex-1 rounded-full bg-cream-200 px-4 text-sm outline-none"
                />
              </div>
              <Button variant="wine" onClick={handleSaveAddress} disabled={pending}>
                {pending ? "Guardando..." : "Guardar dirección"}
              </Button>
            </div>
          ) : (
            <button
              onClick={() => setShowNewAddressForm(true)}
              className="tap-feedback mt-3 flex w-full items-center gap-2 text-left text-sm text-wine-950/80"
            >
              <MapPin className="size-4 shrink-0" />
              {selectedAddress
                ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.province}`
                : "Agregar una dirección"}
              <Search className="ml-auto size-4 text-wine-950/40" />
            </button>
          )}
        </section>
      ) : (
        <section>
          <h2 className="font-display text-lg font-bold text-wine-950">Local de retiro</h2>
          <div className="mt-3 flex flex-col gap-2">
            {storeLocations.map((store) => (
              <button
                key={store.id}
                onClick={() => setStoreLocationId(store.id)}
                className={cn(
                  "tap-feedback rounded-xl px-4 py-3 text-left text-sm",
                  storeLocationId === store.id
                    ? "bg-wine-950 text-cream-100"
                    : "bg-cream-200 text-wine-950",
                )}
              >
                <p className="font-semibold">{store.name}</p>
                <p className="opacity-80">
                  {store.street}, {store.city}
                </p>
                {store.openingHours && <p className="text-xs opacity-60">{store.openingHours}</p>}
              </button>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="grid grid-cols-2 gap-3">
          {slots.map((slot) => (
            <button
              key={slot.id}
              onClick={() => setSlotId(slot.id)}
              className={cn(
                "tap-feedback rounded-xl px-4 py-3 text-left",
                slotId === slot.id ? "bg-wine-950 text-cream-100" : "bg-cream-200 text-wine-950",
              )}
            >
              <span
                className={cn(
                  "text-xs font-medium",
                  slotId === slot.id ? "text-gold-500" : "text-gold-600",
                )}
              >
                {fulfillmentType === "delivery" ? "Entrega refrigerada" : "Retiro en local"}
              </span>
              <p className="font-display text-lg font-bold">
                {slot.startTime.slice(0, 5)} a {slot.endTime.slice(0, 5)}h
              </p>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-wine-950">Medio de pago</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <button
            onClick={() => setPaymentMethod("card_on_delivery")}
            className={cn(
              "tap-feedback rounded-xl px-4 py-3 text-left",
              paymentMethod === "card_on_delivery"
                ? "bg-wine-950 text-cream-100"
                : "bg-cream-200 text-wine-950",
            )}
          >
            <span className="text-xs font-medium text-gold-600">Al recibir</span>
            <p className="font-display text-lg font-bold">Débito/crédito</p>
          </button>
          <button
            onClick={() => setPaymentMethod("online_transfer")}
            className={cn(
              "tap-feedback rounded-xl px-4 py-3 text-left",
              paymentMethod === "online_transfer"
                ? "bg-wine-950 text-cream-100"
                : "bg-cream-200 text-wine-950",
            )}
          >
            <span className="text-xs font-medium text-gold-600">Online</span>
            <p className="font-display text-lg font-bold">Transferencia</p>
          </button>
        </div>
      </section>

      <div className="flex items-center justify-between">
        <span className="font-display text-lg font-bold text-wine-950">Total estimado</span>
        <div className="text-right">
          <span className="font-display text-lg font-bold text-wine-950">
            {formatCurrency(total)}
          </span>
          <p className="text-[11px] text-wine-950/50">
            El importe final se ajusta
            <br />
            al peso real del corte
          </p>
        </div>
      </div>

      <Button variant="dark" className="w-full" disabled={!canContinue} onClick={handleContinue}>
        Siguiente
      </Button>
    </div>
  );
}
