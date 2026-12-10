// API client for the Noroff Online Shop. All requests and error handling go through here.
import type {
  ApiErrorResponse,
  Product,
  ProductResponse,
  ProductsResponse,
} from "@/lib/types";

const API_BASE_URL = "https://v2.api.noroff.dev/online-shop";

/** Error the pages can show. status is 0 when the API could not be reached. */
export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/** Fetches a path under the base URL and returns the JSON body as T. */
async function request<T>(path: string): Promise<T> {
  let response: Response;

  try {
    // Cached for an hour per URL, so the API is called at most once an hour.
    response = await fetch(`${API_BASE_URL}${path}`, {
      next: { revalidate: 3600 },
    });
  } catch {
    // fetch only throws when the network fails, not on 4xx or 5xx.
    throw new ApiError(
      "Could not reach the shop. Check your connection and try again.",
      0,
    );
  }

  if (!response.ok) {
    const body = (await response
      .json()
      .catch(() => null)) as ApiErrorResponse | null;
    const message =
      body?.errors[0]?.message ??
      `Request failed with status ${response.status}`;
    throw new ApiError(message, response.status);
  }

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
