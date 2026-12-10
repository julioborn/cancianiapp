"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Beef, Globe, Pencil, Trash2 } from "lucide-react";
import { useCartStore, cartTotal } from "@/lib/cart-store";
import { useCheckoutStore } from "@/lib/checkout-store";
import { formatCurrency, formatWeight } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { getCheckoutSummary, type CheckoutSummary } from "@/lib/actions/checkout-summary";
import { createOrder } from "@/lib/actions/orders";

export function ReviewOrder() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clear);
  const checkout = useCheckoutStore();

  const [hydrated, setHydrated] = useState(false);
  const [summary, setSummary] = useState<CheckoutSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const confirmedRef = useRef(false);

  useEffect(() => setHydrated(true), []);

  useEffect(() => {
    if (!hydrated || confirmedRef.current) return;
    if (items.length === 0) {
      router.replace("/carrito");
      return;
    }
    if (!checkout.deliverySlotId || !checkout.paymentMethod) {
      router.replace("/entrega");
      return;
    }
    getCheckoutSummary({
      deliverySlotId: checkout.deliverySlotId,
      addressId: checkout.addressId,
      storeLocationId: checkout.storeLocationId,
    }).then(setSummary);
  }, [hydrated, items.length, checkout, router]);

  if (!hydrated || !summary) return null;

  const total = cartTotal(items);

  function handleConfirm() {
    setError(null);
    startTransition(async () => {
      try {
        const result = await createOrder({
          fulfillmentType: checkout.fulfillmentType!,
          addressId: checkout.addressId,
          storeLocationId: checkout.storeLocationId,
          deliverySlotId: checkout.deliverySlotId!,
          paymentMethod: checkout.paymentMethod!,
          items: items.map((i) => ({
            productId: i.productId,
            weightKg: i.weightKg,
            pricePerKg: i.pricePerKg,
          })),
        });
        confirmedRef.current = true;
        clearCart();
        checkout.reset();
        router.push(`/confirmacion/${result.orderNumber}`);
      } catch {
        setError("No pudimos confirmar tu pedido. Probá de nuevo.");
      }
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.productId} className="overflow-hidden rounded-2xl bg-cream-200">
            <div className="relative flex aspect-square items-center justify-center bg-cream-200">
              {item.isTraceable && (
                <span className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-cream-100/90 px-2 py-0.5 text-[10px] font-medium text-wine-950">
                  <Globe className="size-3" />
                  Trazable
                </span>
              )}
              {item.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.imageUrl} alt={item.name} className="size-full object-contain p-4" />
              ) : (
                <Beef className="size-12 text-wine-950/15" strokeWidth={1} />
              )}
            </div>
            <div className="flex items-center justify-between bg-wine-950 px-4 py-3 text-cream-100">
              <div>
                <p className="text-xs font-medium text-gold-500">
                  {item.name} — {formatWeight(item.weightKg)}
                </p>
                <p className="font-display text-lg font-bold">
                  {formatCurrency(item.pricePerKg * item.weightKg)}
                </p>
              </div>
              <div className="flex items-center">
                <button
                  aria-label="Editar"
                  onClick={() => router.push(`/producto/${item.slug}`)}
                  className="tap-feedback flex size-9 items-center justify-center"
                >
                  <Pencil className="size-4 text-cream-100/70" />
                </button>
                <button
                  aria-label="Quitar"
                  onClick={() => removeItem(item.productId)}
                  className="tap-feedback flex size-9 items-center justify-center"
                >
                  <Trash2 className="size-4 text-cream-100/70" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <section>
        <h2 className="font-display text-lg font-bold text-wine-950">Detalle</h2>
        <p className="mt-2 text-sm text-wine-950/70">{summary.locationLabel}</p>
        <div className="mt-3 rounded-xl bg-wine-950 px-4 py-3 text-cream-100">
          <span className="text-xs font-medium text-gold-500">
            {checkout.fulfillmentType === "delivery" ? "Entrega refrigerada" : "Retiro en local"}
          </span>
          <p className="font-display text-lg font-bold">{summary.slotTimeLabel}</p>
        </div>
        <div className="mt-3 rounded-xl bg-wine-950 px-4 py-3 text-cream-100">
          <span className="text-xs font-medium text-gold-500">
            {checkout.paymentMethod === "card_on_delivery" ? "Al recibir" : "Online"}
          </span>
          <p className="font-display text-lg font-bold">
            {checkout.paymentMethod === "card_on_delivery" ? "Débito/crédito" : "Transferencia"}
          </p>
        </div>
      </section>

      <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-cream-100 to-gold-500/40 px-1 py-2">
        <span className="font-display text-lg font-bold text-wine-950">Total estimado</span>
        <div className="text-right">
          <span className="font-display text-lg font-bold text-wine-950">
            {formatCurrency(total)}
          </span>
          <p className="text-[11px] text-wine-950/60">
            El importe final se ajusta
            <br />
            al peso real del corte
          </p>
        </div>
      </div>

      {error && <p className="text-center text-sm text-red-700">{error}</p>}

      <Button variant="wine" className="w-full" onClick={handleConfirm} disabled={pending}>
        {pending ? "Confirmando..." : "Confirmar"}
      </Button>
    </div>
  );
}
