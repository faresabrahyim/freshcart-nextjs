import { api } from "./api";
import type { CategoriesResponse, Product, ProductsResponse } from "@/types/product.types";

export async function getProducts(): Promise<Product[]> {
  const { data } = await api.get<ProductsResponse>("/products");
  return data.data;
}

export async function getProductById(id: string): Promise<Product> {
  const { data } = await api.get<{ data: Product }>(`/products/${id}`);
  return data.data;
}

export async function getCategories(): Promise<CategoriesResponse["data"]> {
  const { data } = await api.get<CategoriesResponse>("/categories");
  return data.data;
}
