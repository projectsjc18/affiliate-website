import { Metadata } from "next";
import prisma from "@/lib/prisma";
import ProductGrid from "@/components/ui/ProductGrid";

export const metadata: Metadata = {
  title: "All Products",
  description: "Browse our full catalog of affiliate products.",
};

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">All Products</h1>
      <p className="mt-2 text-zinc-600">{products.length} products available</p>
      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
