import { cn } from "@/lib/utils";

const steps = [
  { key: "pedido", label: "Pedido", mark: "A" },
  { key: "entrega", label: "Entrega", mark: "B" },
  { key: "revisa", label: "Revisá", mark: "C" },
] as const;

export function CheckoutSteps({ current }: { current: (typeof steps)[number]["key"] }) {
  const currentIndex = steps.findIndex((s) => s.key === current);

  return (
    <div className="flex items-center gap-2 text-sm">
      {steps.map((step, i) => (
        <div key={step.key} className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "flex size-6 items-center justify-center rounded-full text-xs font-bold",
                i <= currentIndex ? "bg-gold-500 text-wine-950" : "bg-wine-950/15 text-wine-950/50",
              )}
            >
              {step.mark}
            </span>
            <span
              className={cn(
                "font-medium",
                i === currentIndex ? "text-gold-600" : "text-wine-950/50",
              )}
            >
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && <span className="h-px w-6 bg-wine-950/15" />}
        </div>
      ))}
    </div>
  );
}
