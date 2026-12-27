import type { Product } from "@/lib/types";

/**
 * Finds the products whose title or one of whose tags contains the query, ignoring case.
 *
 * @param products - The products to search in.
 * @param query - What the user typed. Spaces around it are ignored.
 * @returns The hits, or an empty list for an empty query.
 */
export function searchProducts(products: Product[], query: string): Product[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];

  return products.filter(
    ({ title, tags }) =>
      title.toLowerCase().includes(needle) ||
      tags.some((tag) => tag.toLowerCase().includes(needle)),
  );
}

/**
 * Splits a text around the first match of the query, so the match can go in `<mark>`.
 *
 * @param text - The text to split, for example a product title.
 * @param query - What the user typed. Case and spaces around it are ignored.
 * @returns The text before, in and after the match, or `null` when there is no match.
 */
export function splitMatch(
  text: string,
  query: string,
): [before: string, match: string, after: string] | null {
  const needle = query.trim().toLowerCase();
  const start = needle ? text.toLowerCase().indexOf(needle) : -1;
  if (start === -1) return null;

  const end = start + needle.length;
  return [text.slice(0, start), text.slice(start, end), text.slice(end)];
}
