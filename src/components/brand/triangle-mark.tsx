import Image from "next/image";
import { cn } from "@/lib/utils";

// Ícono oficial "el Corte Canciani" (etiqueta dorada), usado en headers.
export function TriangleMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/triangle-mark-gold.png"
      alt=""
      width={124}
      height={122}
      className={cn("h-8 w-auto object-contain", className)}
    />
  );
}
