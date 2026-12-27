import { getDiscountPercent } from "@/lib/price";
import type { Product } from "@/lib/types";

// How the product grid is sorted and filtered. Lives in the URL, so it can be shared and survives reload.

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
  { value: "name", label: "Name: A–Z" },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]["value"];

/** "Top rated" filter: products rated at least this. */
export const MIN_RATING = 4;

export interface ListOptions {
  sort: SortOption;
  onSale: boolean;
  topRated: boolean;
  /** Only products with this tag, or null for all. Set by the category link on the product page. */
  tag: string | null;
}

/** searchParams as Next.js gives them to a page. */
export type SearchParams = Record<string, string | string[] | undefined>;

/**
 * Reads the sort order and the filters from the URL.
 *
 * @param params - `searchParams` from the page.
 * @returns The options. Anything unknown falls back to the default.
 */
export function parseListOptions(params: SearchParams): ListOptions {
  return {
    sort:
      SORT_OPTIONS.find((option) => option.value === params.sort)?.value ??
      "featured",
    onSale: params.deals === "1",
    topRated: params.rating === String(MIN_RATING),
    tag: typeof params.tag === "string" && params.tag ? params.tag : null,
  };
}

/**
 * Builds the home page URL for the given options.
 *
 * @param options - The sort order and the filters the link should give.
 * @returns The URL. Defaults are left out, so no options gives "/".
 */
export function listHref({ sort, onSale, topRated, tag }: ListOptions): string {
  const params = new URLSearchParams();
  if (onSale) params.set("deals", "1");
  if (topRated) params.set("rating", String(MIN_RATING));
  if (tag) params.set("tag", tag);
  if (sort !== "featured") params.set("sort", sort);

  const query = params.toString();
  return query ? `/?${query}` : "/";
}

/**
 * Keeps the products that pass every active filter.
 *
 * @param products - The products to filter.
 * @param options - The active filters. The sort order is not used here.
 * @returns The products that are left, in the same order.
 */
export function filterProducts(
  products: Product[],
  { onSale, topRated, tag }: ListOptions,
): Product[] {
  return products.filter(
    (product) =>
      (!onSale ||
        getDiscountPercent(product.price, product.discountedPrice) > 0) &&
      (!topRated || product.rating >= MIN_RATING) &&
      (tag === null || product.tags.includes(tag)),
  );
}

/**
 * Sorts the products without changing the given list. Price is the price the customer pays.
 *
 * @param products - The products to sort.
 * @param sort - The sort order. "featured" keeps the API order.
 * @returns The sorted products.
 */
export function sortProducts(products: Product[], sort: SortOption): Product[] {
  switch (sort) {
    case "price-asc":
      return products.toSorted((a, b) => a.discountedPrice - b.discountedPrice);
    case "price-desc":
      return products.toSorted((a, b) => b.discountedPrice - a.discountedPrice);
    case "rating":
      return products.toSorted((a, b) => b.rating - a.rating);
    case "name":
      return products.toSorted((a, b) => a.title.localeCompare(b.title, "en"));
    case "featured":
      return products;
  }
}
