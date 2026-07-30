import Link from "next/link";

interface CategoryCardProps {
  name: string;
  slug: string;
  count: number;
}

export default function CategoryCard({ name, slug, count }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${slug}`}
      className="flex flex-col gap-1 rounded-xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-md"
    >
      <h3 className="font-semibold text-zinc-900">{name}</h3>
      <p className="text-sm text-zinc-500">
        {count} {count === 1 ? "product" : "products"}
      </p>
    </Link>
  );
}
