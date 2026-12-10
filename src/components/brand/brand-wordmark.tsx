import { cn } from "@/lib/utils";
import { TriangleMark } from "@/components/brand/triangle-mark";

export function BrandWordmark({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-display font-bold", className)}>
      <TriangleMark className={cn("h-8", markClassName)} />
      <span className="flex flex-col leading-none">
        <span className="text-lg italic">el Corte</span>
        <span className="text-[0.6em] not-italic tracking-wide uppercase">Canciani</span>
      </span>
    </span>
  );
}
