"use client";

import Image from "next/image";
import { useCategories } from "@/hooks/useCategories";
import { Loading } from "@/components/common/Loading";
import { ErrorMessage } from "@/components/common/ErrorMessage";

export default function CategoriesPage() {
  const { data, isLoading, isError } = useCategories();
  return (
    <section className="container-page py-10">
      <h1 className="mb-7 text-3xl font-bold">Categories</h1>
      {isLoading && <Loading />}
      {isError && <ErrorMessage />}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {data?.map((category) => (
          <article key={category._id} className="overflow-hidden rounded-xl border bg-white">
            <div className="relative aspect-square">
              <Image src={category.image} alt={category.name} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover" />
            </div>
            <h2 className="p-4 font-semibold">{category.name}</h2>
          </article>
        ))}
      </div>
    </section>
  );
}
