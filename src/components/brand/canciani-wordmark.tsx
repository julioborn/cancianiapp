import { cn } from "@/lib/utils";

// Isologo largo "CANCIANI" recoloreado vía CSS mask, para usarlo sobre
// fondos oscuros (login, banners) manteniendo la forma original del asset.
export function CancianiWordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-block h-6 bg-current", className)}
      style={{
        aspectRatio: "2058 / 671",
        maskImage: "url(/brand/canciani-wordmark.png)",
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskImage: "url(/brand/canciani-wordmark.png)",
        WebkitMaskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
      }}
      aria-hidden
    />
  );
}
