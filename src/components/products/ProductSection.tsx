"use client";

import { useProducts } from "@/hooks/useProducts";
import { ProductCard } from "./ProductCard";
import { Loading } from "@/components/common/Loading";
import { ErrorMessage } from "@/components/common/ErrorMessage";

export function ProductSection() {
  const { data: products, isLoading, isError } = useProducts();

  return (
    <section className="container-page py-12">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold text-green-700">Our selection</p>
          <h2 className="mt-1 text-3xl font-bold">Popular products</h2>
        </div>
      </div>
      {isLoading && <Loading />}
      {isError && <ErrorMessage message="Could not load products from the API." />}
      {products && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.slice(0, 8).map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
      )}
    </section>
  );
}
