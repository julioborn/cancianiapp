import { cn } from "@/lib/utils";

// Etiqueta outline oficial de Canciani, recoloreada vía CSS mask (el asset
// fuente solo aporta la forma/alpha; el color sale de currentColor).
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-block size-8 bg-current", className)}
      style={{
        maskImage: "url(/brand/triangle-outline.png)",
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskImage: "url(/brand/triangle-outline.png)",
        WebkitMaskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
      }}
      aria-hidden
    />
  );
}
