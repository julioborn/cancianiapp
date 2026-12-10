import { cn } from "@/lib/utils";

// Forma simplificada del colgante/etiqueta de la marca Canciani (ver App.pdf, p.1).
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" fill="none" className={cn("size-8", className)} aria-hidden>
      <path
        d="M8 10C8 5.58 13.37 2 20 2h8c6.63 0 12 3.58 12 8l-2.6 30.8C46.7 46.4 42 52 36 52H12c-6 0-10.7-5.6-11.4-11.2L8 10Z"
        fill="currentColor"
      />
      <circle cx="24" cy="12" r="4" className="fill-wine-950" />
    </svg>
  );
}
