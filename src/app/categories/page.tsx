import { Metadata } from "next";
import prisma from "@/lib/prisma";
import CategoryCard from "@/components/ui/CategoryCard";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse products by category.",
};

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">Categories</h1>
      <p className="mt-2 text-zinc-600">
        {categories.length} {categories.length === 1 ? "category" : "categories"} available
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            name={cat.name}
            slug={cat.slug}
            count={cat._count.products}
          />
        ))}
      </div>
    </div>
  );
}
