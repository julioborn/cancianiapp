import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/lib/supabase/types";

const steps: { statuses: OrderStatus[]; label: string; note?: string }[] = [
  { statuses: ["received"], label: "Pedido recibido" },
  {
    statuses: ["preparing"],
    label: "Preparamos tu corte",
    note: "Te avisamos al confirmar el peso",
  },
  { statuses: ["out_for_delivery", "ready_for_pickup", "completed"], label: "Sale a tu domicilio" },
];

const order: OrderStatus[] = [
  "received",
  "preparing",
  "out_for_delivery",
  "ready_for_pickup",
  "completed",
];

export function OrderProgress({ status }: { status: OrderStatus }) {
  const currentIndex = order.indexOf(status);

  return (
    <div className="mt-3 flex items-start gap-2">
      {steps.map((step, i) => {
        const stepIndex = order.indexOf(step.statuses[0]);
        const active = currentIndex >= stepIndex;

        return (
          <div key={step.label} className="flex flex-1 flex-col items-center text-center">
            <div className="flex w-full items-center">
              <span
                className={cn(
                  "mx-auto size-4 rounded-full",
                  active ? "bg-gold-500" : "bg-cream-100/20",
                )}
              />
              {i < steps.length - 1 && (
                <span className={cn("h-px flex-1", active ? "bg-gold-500" : "bg-cream-100/20")} />
              )}
            </div>
            <p className={cn("mt-2 text-xs font-medium", active ? "text-gold-500" : "text-cream-100/50")}>
              {step.label}
            </p>
            {step.note && <p className="mt-0.5 text-[10px] text-cream-100/50">{step.note}</p>}
          </div>
        );
      })}
    </div>
  );
}
