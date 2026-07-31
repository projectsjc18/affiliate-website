import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold tracking-tight text-zinc-900">
          AffiliateHub
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium text-zinc-600">
          <Link href="/products" className="hover:text-zinc-900 transition-colors">
            Products
          </Link>
          <Link href="/categories" className="hover:text-zinc-900 transition-colors">
            Categories
          </Link>
          <Link href="/search" className="hover:text-zinc-900 transition-colors">
            Search
          </Link>
          <Link href="/admin" className="hover:text-zinc-900 transition-colors">
            Admin
          </Link>
        </div>
      </nav>
    </header>
  );
}
