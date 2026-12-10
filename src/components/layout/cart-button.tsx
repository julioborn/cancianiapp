"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

export function CartButton({ tone = "light" }: { tone?: "light" | "dark" }) {
  const items = useCartStore((s) => s.items);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);
  const count = hydrated ? items.length : 0;

  return (
    <Link
      href="/carrito"
      className={cn(
        "tap-feedback relative",
        tone === "light" ? "text-wine-950" : "text-cream-100",
      )}
    >
      <ShoppingCart className="size-7" strokeWidth={1.75} />
      {count > 0 && (
        <span className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-gold-500 text-[11px] font-bold text-wine-950">
          {count}
        </span>
      )}
    </Link>
  );
}
