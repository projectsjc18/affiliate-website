import { Metadata } from "next";
import prisma from "@/lib/prisma";
import ProductGrid from "@/components/ui/ProductGrid";
import SearchBar from "@/components/ui/SearchBar";

export const metadata: Metadata = {
  title: "Search Products",
  description: "Search our affiliate product catalog.",
};

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  const products = query
    ? await prisma.product.findMany({
        where: {
          OR: [
            { name: { contains: query } },
            { description: { contains: query } },
            { vendor: { contains: query } },
          ],
        },
        include: { category: true },
        orderBy: { createdAt: "desc" },
      })
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">Search Products</h1>
      <div className="mt-4">
        <SearchBar />
      </div>

      {query && (
        <div className="mt-8">
          <p className="mb-6 text-zinc-600">
            {products.length === 0
              ? `No results for "${query}"`
              : `Found ${products.length} ${products.length === 1 ? "result" : "results"} for "${query}"`}
          </p>
          <ProductGrid products={products} />
        </div>
      )}
    </div>
  );
}
