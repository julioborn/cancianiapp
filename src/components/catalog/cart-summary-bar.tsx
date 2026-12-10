"use client";

import { useEffect, useState } from "react";
import { cartTotal, useCartStore } from "@/lib/cart-store";
import { formatCurrency } from "@/lib/utils";

export function CartSummaryBar() {
  const items = useCartStore((s) => s.items);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const total = hydrated ? cartTotal(items) : 0;

  return (
    <div className="sticky bottom-[72px] z-10 flex items-center justify-between border-t border-wine-950/10 bg-cream-100 px-5 py-4">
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
  );
}
