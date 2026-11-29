import { api } from "./api";

export async function getCart(token: string) {
  const { data } = await api.get("/cart", {
    headers: { token }
  });
  return data;
}

export async function addToCart(productId: string, token: string) {
  const { data } = await api.post("/cart", { productId }, {
    headers: { token }
  });
  return data;
}

export async function removeFromCart(productId: string, token: string) {
  const { data } = await api.delete(`/cart/${productId}`, {
    headers: { token }
  });
  return data;
}
