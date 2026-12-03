// Types for the Noroff Online Shop API (https://docs.noroff.dev/docs/v2/basic/online-shop).

export interface ProductImage {
  url: string;
  alt: string;
}

export interface Review {
  id: string;
  username: string;
  rating: number;
  description: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  discountedPrice: number;
  image: ProductImage;
  rating: number;
  tags: string[];
  reviews: Review[];
}

export interface PaginationMeta {
  isFirstPage: boolean;
  isLastPage: boolean;
  currentPage: number;
  previousPage: number | null;
  nextPage: number | null;
  pageCount: number;
  totalCount: number;
}

/** Every Noroff response wraps its content in data and meta. */
export interface ApiResponse<T, M> {
  data: T;
  meta: M;
}

/** GET /online-shop */
export type ProductsResponse = ApiResponse<Product[], PaginationMeta>;

/** GET /online-shop/<id>. Meta is an empty object. */
export type ProductResponse = ApiResponse<Product, Record<string, never>>;

/** Error body the API sends with 4xx and 5xx statuses. */
export interface ApiErrorResponse {
  errors: {
    message: string;
    code?: string;
    path?: string[];
  }[];
  status: string;
  statusCode: number;
}
