"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Beef, ChevronLeft, ChevronRight, Globe, Minus, Plus } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { formatCurrency, formatWeight } from "@/lib/utils";
import { IconButton } from "@/components/ui/icon-button";
import { Button } from "@/components/ui/button";
import type { ProductDetail } from "@/lib/data/catalog";

export function ProductDetailView({ product }: { product: ProductDetail }) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const [weightKg, setWeightKg] = useState(Math.max(product.minWeightKg, 1));
  const [imageIndex, setImageIndex] = useState(0);

  const step = product.stepWeightKg;
  const clamp = (v: number) =>
    Math.min(product.maxWeightKg, Math.max(product.minWeightKg, Math.round(v * 100) / 100));

  function handleAdd() {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        pricePerKg: product.pricePerKg,
        isTraceable: product.isTraceable,
        imageUrl: product.imageUrl,
      },
      weightKg,
    );
    router.push("/carrito");
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="overflow-hidden rounded-2xl bg-cream-200">
        <div className="relative flex aspect-square items-center justify-center">
          {product.isTraceable && (
            <span className="absolute top-3 left-3 z-10 flex items-center gap-1 rounded-full bg-cream-100/90 px-2.5 py-1 text-xs font-medium text-wine-950">
              <Globe className="size-4" />
              Trazable
            </span>
          )}
          {product.images.length > 1 && (
            <>
              <button
                onClick={() => setImageIndex((i) => (i === 0 ? product.images.length - 1 : i - 1))}
                className="tap-feedback absolute left-3 z-10 flex size-9 items-center justify-center rounded-full bg-cream-100/90 text-wine-950"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                onClick={() => setImageIndex((i) => (i + 1) % product.images.length)}
                className="tap-feedback absolute right-3 z-10 flex size-9 items-center justify-center rounded-full bg-cream-100/90 text-wine-950"
              >
                <ChevronRight className="size-4" />
              </button>
            </>
          )}
          {product.images[imageIndex] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.images[imageIndex]}
              alt={product.name}
              className="size-full object-contain p-10"
            />
          ) : (
            <Beef className="size-24 text-wine-950/15" strokeWidth={1} />
          )}
        </div>

        <div className="flex items-start justify-between px-5 py-4">
          <div>
            <span className="text-xs font-semibold text-gold-600">Añadir corte</span>
            <h2 className="font-display text-2xl font-bold text-wine-950">{product.name}</h2>
          </div>
          <span className="font-display text-xl font-bold text-wine-950">
            {formatCurrency(product.pricePerKg * weightKg)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-6">
        <IconButton
          variant="dark"
          onClick={() => setWeightKg((w) => clamp(w - step))}
          aria-label="Reducir peso"
        >
          <Minus className="size-5" />
        </IconButton>
        <div className="text-center">
          <p className="text-xs text-wine-950/60">Elegí el peso aproximado</p>
          <p className="font-display text-2xl font-bold text-gold-600">{formatWeight(weightKg)}</p>
        </div>
        <IconButton
          variant="dark"
          onClick={() => setWeightKg((w) => clamp(w + step))}
          aria-label="Aumentar peso"
        >
          <Plus className="size-5" />
        </IconButton>
        <IconButton variant="gold" size="lg" onClick={handleAdd} aria-label="Añadir al pedido">
          <Plus className="size-6" />
        </IconButton>
      </div>

      {product.shortDescription && (
        <div>
          <h3 className="font-display text-lg font-bold text-gold-600">
            {product.shortDescription}
          </h3>
          {product.description && (
            <p className="mt-2 text-sm leading-relaxed text-wine-950/70">{product.description}</p>
          )}
        </div>
      )}

      <Button variant="dark" className="w-full" onClick={handleAdd}>
        Añadir al pedido
      </Button>
    </div>
  );
}
