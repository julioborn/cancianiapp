"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { cartTotal, useCartStore } from "@/lib/cart-store";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CartItemRow } from "@/components/cart/cart-item-row";

export function CartList() {
  const items = useCartStore((s) => s.items);
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  if (!hydrated) return null;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <p className="text-wine-950/60">Todavía no agregaste cortes a tu pedido.</p>
        <Button variant="dark" onClick={() => router.push("/")}>
          Ver el catálogo
        </Button>
      </div>
    );
  }

  const total = cartTotal(items);

  return (
    <div className="flex flex-col gap-4 pb-4">
      {items.map((item) => (
        <CartItemRow key={item.productId} item={item} />
      ))}

      <div className="mt-2 flex items-center justify-between">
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

      <Button variant="dark" className="w-full justify-between" onClick={() => router.push("/entrega")}>
        Entrega y pago
        <span className="flex size-8 items-center justify-center rounded-full bg-gold-500 text-wine-950">
          <ArrowRight className="size-4" />
        </span>
      </Button>
    </div>
  );
}
