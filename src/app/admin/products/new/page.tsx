import { Metadata } from "next";
import prisma from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Add Product",
  description: "Add a new product to the catalog",
};

export default function NewProductPage() {
  async function addProduct(formData: FormData) {
    "use server";
    const get = (k: string) => (formData.get(k) ? String(formData.get(k)) : "");
    const name = get("name");
    const description = get("description");
    const price = parseFloat(get("price") || "0");
    const currency = get("currency") || "USD";
    const imageUrl = get("imageUrl");
    const affiliateUrl = get("affiliateUrl");
    const vendor = get("vendor");
    const categorySlug = get("category") || "uncategorized";

    let category = await prisma.category.findUnique({ where: { slug: categorySlug } });
    if (!category) {
      category = await prisma.category.create({ data: { name: categorySlug, slug: categorySlug } });
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    await prisma.product.create({
      data: {
        name,
        slug,
        description,
        price,
        currency,
        imageUrl,
        affiliateUrl,
        vendor,
        categoryId: category.id,
      },
    });
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-zinc-900">Add Product</h1>

      <form action={addProduct} className="mt-6 grid gap-3">
        <input
          name="name"
          placeholder="Product name"
          required
          className="rounded border px-3 py-2"
        />

        <input name="affiliateUrl" placeholder="Affiliate/referral URL" className="rounded border px-3 py-2" />
        <input name="vendor" placeholder="Vendor" className="rounded border px-3 py-2" />
        <input name="price" type="number" step="0.01" placeholder="Price" className="rounded border px-3 py-2" />
        <input name="currency" placeholder="Currency (USD)" defaultValue="USD" className="rounded border px-3 py-2" />
        <input name="imageUrl" placeholder="Image URL" className="rounded border px-3 py-2" />
        <input name="category" placeholder="Category slug (will create if missing)" className="rounded border px-3 py-2" />
        <textarea name="description" placeholder="Description" rows={4} className="rounded border px-3 py-2" />

        <div>
          <button
            type="submit"
            className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:opacity-95"
          >
            Add product
          </button>
        </div>
      </form>
    </div>
  );
}
