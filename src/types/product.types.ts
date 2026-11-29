export interface Product {
  _id: string;
  title: string;
  slug?: string;
  description?: string;
  price: number;
  priceAfterDiscount?: number;
  imageCover: string;
  images?: string[];
  ratingsAverage?: number;
  ratingsQuantity?: number;
  category?: { _id: string; name: string; image?: string };
  brand?: { _id: string; name: string; image?: string };
  quantity?: number;
}

export interface ProductsResponse {
  results?: number;
  metadata?: { currentPage?: number; numberOfPages?: number; limit?: number };
  data: Product[];
}

export interface CategoriesResponse {
  results?: number;
  data: Array<{ _id: string; name: string; image: string; slug?: string }>;
}

export interface ApiResponse<T> {
  status?: string;
  message?: string;
  token?: string;
  user?: T;
  data?: T;
}
