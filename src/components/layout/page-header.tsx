import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

export function PageHeader({
  title,
  backHref,
  trailing,
}: {
  title: string;
  backHref: string;
  trailing?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <Link
          href={backHref}
          className="tap-feedback flex size-10 shrink-0 items-center justify-center rounded-full bg-cream-100 text-wine-950"
        >
          <ArrowLeft className="size-5" />
        </Link>
        <h1 className="font-display text-2xl font-bold">{title}</h1>
      </div>
      {trailing}
    </div>
  );
}
