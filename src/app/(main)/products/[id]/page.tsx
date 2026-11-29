"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getProductById } from "@/services/product.service";
import { Loading } from "@/components/common/Loading";
import { ErrorMessage } from "@/components/common/ErrorMessage";
import { formatPrice } from "@/utils/formatPrice";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const { data: product, isLoading, isError } = useQuery({
    queryKey: ["product", params.id],
    queryFn: () => getProductById(params.id),
    enabled: Boolean(params.id)
  });

  if (isLoading) return <Loading />;
  if (isError || !product) return <div className="container-page py-10"><ErrorMessage message="Could not load this product." /></div>;

  return (
    <section className="container-page grid gap-8 py-12 md:grid-cols-2">
      <div className="relative min-h-[320px] rounded-2xl bg-white">
        <Image src={product.imageCover} alt={product.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain p-8" />
      </div>
      <div className="self-center">
        <p className="text-sm font-semibold text-green-700">{product.category?.name}</p>
        <h1 className="mt-2 text-3xl font-bold">{product.title}</h1>
        <p className="mt-5 leading-7 text-slate-600">{product.description}</p>
        <p className="mt-6 text-2xl font-extrabold">{formatPrice(product.price)}</p>
        <button type="button" className="mt-6 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white">Add to cart (coming next)</button>
      </div>
    </section>
  );
}
