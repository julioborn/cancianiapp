import Link from "next/link";

export function CategoryChips({ categories }: { categories: { slug: string; name: string }[] }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-1">
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={`/categoria/${c.slug}`}
          className="tap-feedback shrink-0 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-wine-950"
        >
          {c.name}
        </Link>
      ))}
    </div>
  );
}
