import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin",
  description: "Administration dashboard",
};

export default function AdminPage({ searchParams }: { searchParams?: { success?: string; error?: string } }) {
  const success = searchParams?.success;
  const error = searchParams?.error;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">Admin</h1>
      <p className="mt-2 text-zinc-600">Administration tools for the site.</p>

      <div className="mt-6 space-y-3">
        {success && <div className="rounded border border-green-300 bg-green-50 px-3 py-2 text-green-800">{success}</div>}
        {error && <div className="rounded border border-rose-300 bg-rose-50 px-3 py-2 text-rose-800">{error}</div>}

        <Link
          href="/admin/products/new"
          className="inline-block rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:opacity-95"
        >
          Add new product
        </Link>

        <form action="/api/admin/logout" method="post" className="inline-block">
          <button
            type="submit"
            className="ml-3 inline-block rounded border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            Logout
          </button>
        </form>
      </div>
    </div>
  );
}
