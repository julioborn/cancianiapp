import Link from "next/link";
import { ChevronDown, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export function LocationPill({
  street,
  city,
  tone = "onDark",
}: {
  street: string;
  city: string;
  tone?: "onDark" | "onLight";
}) {
  const color = tone === "onDark" ? "text-gold-500" : "text-wine-950";
  const subColor = tone === "onDark" ? "text-gold-500/80" : "text-wine-950/60";

  return (
    <Link href="/perfil" className={cn("tap-feedback flex items-center gap-1.5 text-right", color)}>
      <MapPin className="size-4 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className="flex items-center gap-1 text-sm font-semibold">
          {street}
          <ChevronDown className="size-3.5" />
        </span>
        <span className={cn("text-xs", subColor)}>{city}</span>
      </span>
    </Link>
  );
}
