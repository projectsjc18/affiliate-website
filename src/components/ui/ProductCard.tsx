import Link from "next/link";
import Image from "next/image";
import type { ProductWithCategory } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: ProductWithCategory;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] bg-zinc-100">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            {product.category.name}
          </p>
          <h3 className="mt-1 font-semibold text-zinc-900 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-zinc-600">
            {product.description}
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-zinc-900">
            {formatPrice(product.price, product.currency)}
          </span>
          <span className="text-xs text-zinc-400">{product.vendor}</span>
        </div>
      </div>
    </Link>
  );
}
