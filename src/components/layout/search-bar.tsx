"use client";

import { Mic, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SearchBar({ defaultValue = "" }: { defaultValue?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(defaultValue);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push(value ? `/buscar?q=${encodeURIComponent(value)}` : "/buscar");
      }}
      className="flex h-13 items-center gap-2 rounded-full bg-cream-100 px-4 text-wine-950 shadow-sm"
    >
      <Search className="size-5 shrink-0 text-wine-950/60" />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Buscar en el Corte"
        className="h-full flex-1 bg-transparent text-sm outline-none placeholder:text-wine-950/50"
      />
      <Mic className="size-5 shrink-0 text-wine-950/40" />
    </form>
  );
}
