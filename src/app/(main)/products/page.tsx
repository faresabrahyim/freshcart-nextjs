"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import { ProductCard } from "@/components/products/ProductCard";
import { Loading } from "@/components/common/Loading";
import { ErrorMessage } from "@/components/common/ErrorMessage";

export default function ProductsPage() {
  const { data: products, isLoading, isError } = useProducts();
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => products?.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  ), [products, search]);

  return (
    <section className="container-page py-10">
      <h1 className="text-3xl font-bold">All Products</h1>
      <div className="my-6 flex max-w-md items-center gap-2 rounded-lg border bg-white px-3">
        <Search size={18} className="text-slate-400" />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." className="w-full py-3 outline-none" />
      </div>
      {isLoading && <Loading />}
      {isError && <ErrorMessage />}
      {filteredProducts && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
      )}
    </section>
  );
}
