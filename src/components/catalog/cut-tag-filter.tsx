import Link from "next/link";
import { cn } from "@/lib/utils";

export function CutTagFilter({
  categorySlug,
  tags,
  activeTag,
}: {
  categorySlug: string;
  tags: { slug: string; name: string }[];
  activeTag?: string;
}) {
  const options = [{ slug: undefined, name: "Todos" }, ...tags];

  return (
    <div className="flex gap-3 overflow-x-auto pb-1">
      {options.map((tag) => {
        const active = activeTag === tag.slug;
        const href = tag.slug
          ? `/categoria/${categorySlug}?tag=${tag.slug}`
          : `/categoria/${categorySlug}`;

        return (
          <Link
            key={tag.name}
            href={href}
            className={cn(
              "tap-feedback shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold",
              active ? "bg-gold-500 text-wine-950" : "bg-wine-950 text-cream-100",
            )}
          >
            {tag.name}
          </Link>
        );
      })}
    </div>
  );
}
