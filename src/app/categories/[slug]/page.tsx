import { notFound } from "next/navigation";
import { Metadata } from "next";
import prisma from "@/lib/prisma";
import ProductGrid from "@/components/ui/ProductGrid";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = await prisma.category.findMany({ select: { slug: true } });
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await prisma.category.findUnique({ where: { slug } });
  if (!category) return {};
  return { title: category.name, description: `Browse ${category.name} products.` };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      products: { include: { category: true }, orderBy: { createdAt: "desc" } },
    },
  });

  if (!category) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">{category.name}</h1>
      <p className="mt-2 text-zinc-600">
        {category.products.length}{" "}
        {category.products.length === 1 ? "product" : "products"} available
      </p>
      <div className="mt-8">
        <ProductGrid products={category.products} />
      </div>
    </div>
  );
}
