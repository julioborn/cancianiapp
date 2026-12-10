"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Settings, User } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/perfil", label: "Perfil", icon: User },
  { href: "/", label: "Home", icon: Home },
  { href: "/config", label: "Config.", icon: Settings },
];

export function BottomNav({ tone = "light" }: { tone?: "light" | "dark" }) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "sticky bottom-0 z-20 flex items-center justify-around border-t px-4 py-3",
        tone === "light"
          ? "border-wine-950/10 bg-cream-100/95 backdrop-blur"
          : "border-cream-100/10 bg-wine-950/80 backdrop-blur",
      )}
    >
      {items.map(({ href, label, icon: Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        const activeColor = "text-gold-500";
        const inactiveColor = tone === "light" ? "text-wine-950/60" : "text-cream-100/60";

        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "tap-feedback flex flex-col items-center gap-1 text-xs font-medium",
              active ? activeColor : inactiveColor,
            )}
          >
            <Icon className="size-6" strokeWidth={active ? 2.25 : 1.75} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
