// API client for the Noroff Online Shop. All requests and error handling go through here.
import type { Product } from "@/lib/types";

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

/**
 * Fetches a path under the base URL. Every API call goes through here.
 *
 * @template T - What the API puts in `data`.
 * @param path - The part after the base URL, or an empty string for all products.
 * @returns The content of `data` in the answer.
 * @throws {ApiError} When the API answers with an error. A network failure is thrown on as it is.
 */
async function request<T>(path: string): Promise<T> {
  // Cached for an hour per URL, so the API is called at most once an hour.
  const response = await fetch(`${API_BASE_URL}${path}`, {
    next: { revalidate: 3600 },
  });

  // fetch only throws when the network fails, not on 4xx or 5xx.
  if (!response.ok) throw new ApiError(response.status);

  // Every answer wraps its content in data.
  const { data } = (await response.json()) as { data: T };
  return data;
}

/**
 * Fetches all products (`GET /online-shop`).
 *
 * @returns The products in the order the API gives them.
 * @throws {ApiError} When the API answers with an error.
 */
export function getProducts(): Promise<Product[]> {
  return request("");
}

/**
 * Fetches one product (`GET /online-shop/<id>`).
 *
 * @param id - The product ID from the API.
 * @returns The product.
 * @throws {ApiError} When the API answers with an error, with status 404 if the product does not exist.
 */
export function getProduct(id: string): Promise<Product> {
  return request(`/${encodeURIComponent(id)}`);
}
