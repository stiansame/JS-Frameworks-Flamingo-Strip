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

/** Reads sort and filters from the URL. Anything unknown falls back to the default. */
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

/** The home page URL for the given options. Defaults are left out, so "/" stays "/". */
export function listHref({ sort, onSale, topRated, tag }: ListOptions): string {
  const params = new URLSearchParams();
  if (onSale) params.set("deals", "1");
  if (topRated) params.set("rating", String(MIN_RATING));
  if (tag) params.set("tag", tag);
  if (sort !== "featured") params.set("sort", sort);

  const query = params.toString();
  return query ? `/?${query}` : "/";
}

/** Keeps the products that pass every active filter. */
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

/** Returns a sorted copy. Price is the price the customer pays. "featured" keeps the API order. */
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
