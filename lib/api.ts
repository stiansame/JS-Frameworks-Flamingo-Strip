// API client for the Noroff Online Shop. All requests and error handling go through here.
import type { Product, ProductResponse, ProductsResponse } from "@/lib/types";

const API_BASE_URL = "https://v2.api.noroff.dev/online-shop";

/** Thrown when the API answers with an error. Pages use status to tell "not found" from other failures. */
export class ApiError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`Request failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
  }
}

/** Fetches a path under the base URL and returns the JSON body as T. */
async function request<T>(path: string): Promise<T> {
  // Cached for an hour per URL, so the API is called at most once an hour.
  const response = await fetch(`${API_BASE_URL}${path}`, {
    next: { revalidate: 3600 },
  });

  // fetch only throws when the network fails, not on 4xx or 5xx.
  if (!response.ok) throw new ApiError(response.status);

  return (await response.json()) as T;
}

/** GET /online-shop: all products. */
export async function getProducts(): Promise<Product[]> {
  const { data } = await request<ProductsResponse>("");
  return data;
}

/** GET /online-shop/<id>: one product. Throws ApiError with status 404 if it does not exist. */
export async function getProduct(id: string): Promise<Product> {
  const { data } = await request<ProductResponse>(`/${encodeURIComponent(id)}`);
  return data;
}
