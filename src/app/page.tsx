import prisma from "@/lib/prisma";
import ProductGrid from "@/components/ui/ProductGrid";
import SearchBar from "@/components/ui/SearchBar";
import Link from "next/link";

export default async function Home() {
  const [featured, latest, categories] = await Promise.all([
    prisma.product.findMany({
      where: { featured: true },
      include: { category: true },
      take: 4,
    }),
    prisma.product.findMany({
      include: { category: true },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.category.findMany({
      include: { _count: { select: { products: true } } },
    }),
  ]);

  return (
    <div className="flex-1">
      <section className="bg-gradient-to-br from-zinc-900 to-zinc-700 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-20 text-center sm:px-6 lg:px-8">
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            Discover Great Products
          </h1>
          <p className="max-w-lg text-lg text-zinc-300">
            Curated affiliate listings across top categories. Find the best deals and exclusive recommendations.
          </p>
          <SearchBar />
        </div>
      </section>

      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-zinc-900">Featured Products</h2>
            <Link href="/products" className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors">
              View all &rarr;
            </Link>
          </div>
          <ProductGrid products={featured} />
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-zinc-900">Latest Products</h2>
          <Link href="/products" className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors">
            View all &rarr;
          </Link>
        </div>
        <ProductGrid products={latest} />
      </section>

      <section className="bg-zinc-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-zinc-900">Shop by Category</h2>
            <Link href="/categories" className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors">
              All categories &rarr;
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="rounded-xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <h3 className="font-semibold text-zinc-900">{cat.name}</h3>
                <p className="mt-1 text-sm text-zinc-500">
                  {cat._count.products} {cat._count.products === 1 ? "product" : "products"}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
