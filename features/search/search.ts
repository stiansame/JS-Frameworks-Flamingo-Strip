import type { Product } from "@/lib/types";

/** Products whose title or one of whose tags contains the query, ignoring case. An empty query gives no hits. */
export function searchProducts(products: Product[], query: string): Product[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];

  return products.filter(
    ({ title, tags }) =>
      title.toLowerCase().includes(needle) ||
      tags.some((tag) => tag.toLowerCase().includes(needle)),
  );
}

/** Splits text around the first match of the query, so the match can go in <mark>. Returns null when the text does not contain it. */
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
