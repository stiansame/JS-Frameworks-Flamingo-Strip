import type { Product } from "@/lib/types";

/** A product for tests. Only the given fields matter; the rest is filler. */
export function makeProduct(overrides: Partial<Product>): Product {
  return {
    id: overrides.title ?? "",
    title: "",
    description: "",
    price: 10,
    discountedPrice: 10,
    image: { url: "", alt: "" },
    rating: 0,
    tags: [],
    reviews: [],
    ...overrides,
  };
}
