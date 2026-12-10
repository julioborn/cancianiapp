"use client";

import { Beef, Globe, Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore, type CartItem } from "@/lib/cart-store";
import { formatCurrency, formatWeight } from "@/lib/utils";

export function CartItemRow({ item }: { item: CartItem }) {
  const setWeight = useCartStore((s) => s.setWeight);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <div className="flex overflow-hidden rounded-2xl bg-cream-100 shadow-sm">
      <div className="relative flex size-28 shrink-0 items-center justify-center bg-cream-200">
        {item.isTraceable && (
          <span className="absolute top-1.5 left-1.5 flex items-center gap-1 rounded-full bg-cream-100/90 px-1.5 py-0.5 text-[10px] font-medium text-wine-950">
            <Globe className="size-3" />
            Trazable
          </span>
        )}
        {item.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.imageUrl} alt={item.name} className="size-full object-contain p-3" />
        ) : (
          <Beef className="size-10 text-wine-950/15" strokeWidth={1} />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between bg-wine-950 px-4 py-3 text-cream-100">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-xs text-cream-100/60">Corte seleccionado</span>
            <p className="font-display text-lg font-bold">{item.name}</p>
            <p className="font-semibold text-gold-500">
              {formatCurrency(item.pricePerKg * item.weightKg)}
            </p>
          </div>
          <button
            onClick={() => removeItem(item.productId)}
            aria-label="Quitar"
            className="tap-feedback -m-2 flex size-9 items-center justify-center p-2"
          >
            <Trash2 className="size-5 text-cream-100/70" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setWeight(item.productId, item.weightKg - 0.1)}
            className="tap-feedback flex size-9 items-center justify-center rounded-full bg-gold-500 text-wine-950"
            aria-label="Reducir"
          >
            <Minus className="size-3.5" />
          </button>
          <span className="text-sm font-semibold">{formatWeight(item.weightKg)}</span>
          <button
            onClick={() => setWeight(item.productId, item.weightKg + 0.1)}
            className="tap-feedback flex size-9 items-center justify-center rounded-full bg-gold-500 text-wine-950"
            aria-label="Aumentar"
          >
            <Plus className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
