import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Beef, Globe } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import type { CatalogProduct } from "@/lib/data/catalog";

export function ProductCard({ product }: { product: CatalogProduct }) {
  return (
    <Link
      href={`/producto/${product.slug}`}
      className="tap-feedback flex w-full flex-col overflow-hidden rounded-2xl bg-cream-100 shadow-sm"
    >
      <div className="relative aspect-square w-full bg-cream-200">
        {product.isTraceable && (
          <span className="absolute top-2 left-2 z-10 flex items-center gap-1 rounded-full bg-cream-100/90 px-2 py-1 text-[11px] font-medium text-wine-950">
            <Globe className="size-3.5" />
            Trazable
          </span>
        )}
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-contain p-6"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-wine-950/15">
            <Beef className="size-16" strokeWidth={1} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 px-4 py-3">
        {product.shortDescription && (
          <span className="text-xs font-semibold text-gold-600">{product.shortDescription}</span>
        )}
        <span className="font-display text-lg font-bold text-wine-950">{product.name}</span>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-base font-semibold text-wine-950">
            {formatCurrency(product.pricePerKg)}
            <span className="text-sm font-normal text-wine-950/60"> kg</span>
          </span>
          <span className="flex size-8 items-center justify-center rounded-full bg-gold-500 text-wine-950">
            <ArrowRight className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
