import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { Product } from "@/types/product.types";
import { formatPrice } from "@/utils/formatPrice";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product._id}`}>
        <div className="relative aspect-square bg-slate-100">
          <Image src={product.imageCover} alt={product.title} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-contain p-4" />
        </div>
        <div className="p-4">
          <p className="line-clamp-1 text-xs text-green-700">{product.category?.name ?? "FreshCart"}</p>
          <h3 className="mt-1 line-clamp-2 min-h-12 font-semibold">{product.title}</h3>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="font-bold text-slate-900">{formatPrice(product.price)}</span>
            <span className="flex items-center gap-1 text-xs text-amber-500"><Star size={14} fill="currentColor" /> {product.ratingsAverage ?? "New"}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
