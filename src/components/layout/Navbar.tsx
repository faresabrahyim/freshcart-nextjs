import Link from "next/link";
import { ShoppingCart, Leaf } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-page flex min-h-16 items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold text-green-700">
          <Leaf size={25} /> FreshCart
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-700 md:flex">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/wishlist">Wishlist</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-semibold text-slate-700">Login</Link>
          <Link href="/cart" aria-label="Shopping cart" className="rounded-lg bg-green-700 p-2 text-white">
            <ShoppingCart size={20} />
          </Link>
        </div>
      </div>
    </header>
  );
}
