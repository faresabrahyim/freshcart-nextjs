import Link from "next/link";
import { ProductSection } from "@/components/products/ProductSection";

export default function HomePage() {
  return (
    <div>
      <section className="bg-green-50">
        <div className="container-page grid min-h-[360px] items-center gap-8 py-14 md:grid-cols-2">
          <div>
            <p className="font-semibold text-green-700">Welcome to FreshCart</p>
            <h1 className="mt-3 max-w-xl text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">Fresh groceries delivered to your door.</h1>
            <p className="mt-4 max-w-lg text-slate-600">Discover everyday essentials and fresh products at great prices.</p>
            <Link href="/products" className="mt-7 inline-flex rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800">Shop now</Link>
          </div>
          <div className="rounded-3xl border border-green-100 bg-white p-8 text-center shadow-sm">
            <div className="text-7xl">🥑 🥦 🍓</div>
            <p className="mt-5 text-2xl font-bold text-green-800">Eat fresh. Live better.</p>
            <p className="mt-2 text-sm text-slate-500">Your grocery shopping, made easier.</p>
          </div>
        </div>
      </section>
      <ProductSection />
    </div>
  );
}
