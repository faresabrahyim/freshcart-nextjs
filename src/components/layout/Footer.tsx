import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 bg-slate-950 py-8 text-white">
      <div className="container-page flex flex-col justify-between gap-3 sm:flex-row">
        <div>
          <p className="text-xl font-bold text-green-400">FreshCart</p>
          <p className="mt-1 text-sm text-slate-400">Fresh groceries, delivered simply.</p>
        </div>
        <div className="flex gap-5 text-sm text-slate-300">
          <Link href="/products">Products</Link>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </div>
      </div>
    </footer>
  );
}
