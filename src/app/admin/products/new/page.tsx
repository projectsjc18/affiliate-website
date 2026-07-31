import { Metadata } from "next";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Add Product",
  description: "Add a new product to the catalog",
};

export default function NewProductPage() {
  async function addProduct(formData: FormData) {
    "use server";
    const get = (k: string) => (formData.get(k) ? String(formData.get(k)) : "");

    const name = get("name").trim();
    const description = get("description").trim();
    const price = parseFloat(get("price") || "0");
    const currency = get("currency") || "USD";
    const imageUrl = get("imageUrl").trim();
    const affiliateUrl = get("affiliateUrl").trim();
    const vendor = get("vendor").trim();
    const categorySlug = (get("category") || "uncategorized").trim();
    const adminToken = get("adminToken").trim();

    // Basic server-side validation
    if (!name) return redirect(`/admin?error=${encodeURIComponent("Name is required")}`);
    if (!affiliateUrl || !/^https?:\/\//.test(affiliateUrl))
      return redirect(`/admin?error=${encodeURIComponent("Affiliate URL must be a valid http(s) URL")}`);
    if (Number.isNaN(price) || price < 0) return redirect(`/admin?error=${encodeURIComponent("Price must be >= 0")}`);

    // Optional simple admin token check (set ADMIN_TOKEN in env to enable)
    const expectedToken = process.env.ADMIN_TOKEN || "";
    if (expectedToken) {
      if (!adminToken || adminToken !== expectedToken) {
        return redirect(`/admin?error=${encodeURIComponent("Invalid admin token")}`);
      }
    }

    try {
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
          imageUrl: imageUrl || "",
          affiliateUrl,
          vendor,
          categoryId: category.id,
        },
      });

      return redirect(`/admin?success=${encodeURIComponent("Product created")}`);
    } catch (err) {
      console.error(err);
      return redirect(`/admin?error=${encodeURIComponent("Error creating product")}`);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-zinc-900">Add Product</h1>

      <form action={addProduct} className="mt-6 grid gap-3">
        <input name="name" placeholder="Product name" required className="rounded border px-3 py-2" />

        <input name="affiliateUrl" placeholder="Affiliate/referral URL" className="rounded border px-3 py-2" />
        <input name="vendor" placeholder="Vendor" className="rounded border px-3 py-2" />
        <input name="price" type="number" step="0.01" placeholder="Price" className="rounded border px-3 py-2" />
        <input name="currency" placeholder="Currency (USD)" defaultValue="USD" className="rounded border px-3 py-2" />
        <input name="imageUrl" placeholder="Image URL" className="rounded border px-3 py-2" />
        <input name="category" placeholder="Category slug (will create if missing)" className="rounded border px-3 py-2" />
        <textarea name="description" placeholder="Description" rows={4} className="rounded border px-3 py-2" />

        {/* If ADMIN_TOKEN is set on the server, the form exposes a token input to validate the request. */}
        <input name="adminToken" type="password" placeholder="Admin token (if enabled)" className="rounded border px-3 py-2" />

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
