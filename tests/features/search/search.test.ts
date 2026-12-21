import { describe, expect, it } from "vitest";
import { searchProducts, splitMatch } from "@/features/search/search";
import type { Product } from "@/lib/types";

// Only title and tags matter to the search, so the rest is filler.
function product(title: string, tags: string[] = []): Product {
  return {
    id: title,
    title,
    tags,
    description: "",
    price: 10,
    discountedPrice: 10,
    image: { url: "", alt: "" },
    rating: 0,
    reviews: [],
  };
}

const products = [
  product("Gold headphones", ["electronics"]),
  product("Gold Earrings", ["fashion", "jewelry"]),
  product("Black watch", ["fashion"]),
];

describe("searchProducts", () => {
  it("matches the title, ignoring case", () => {
    expect(searchProducts(products, "GOLD").map((p) => p.title)).toEqual([
      "Gold headphones",
      "Gold Earrings",
    ]);
  });

  it("matches a tag", () => {
    expect(searchProducts(products, "fashion").map((p) => p.title)).toEqual([
      "Gold Earrings",
      "Black watch",
    ]);
  });

  it("ignores spaces around the query", () => {
    expect(searchProducts(products, "  watch ")).toHaveLength(1);
  });

  it("returns no hits when nothing matches", () => {
    expect(searchProducts(products, "flamingo")).toEqual([]);
  });

  it("returns no hits for an empty or blank query", () => {
    expect(searchProducts(products, "")).toEqual([]);
    expect(searchProducts(products, "   ")).toEqual([]);
  });
});

describe("splitMatch", () => {
  it("splits around the match and keeps the original case", () => {
    expect(splitMatch("Gold Earrings", "ear")).toEqual([
      "Gold ",
      "Ear",
      "rings",
    ]);
  });

  it("returns null when the text does not contain the query", () => {
    expect(splitMatch("Black watch", "fashion")).toBeNull();
  });

  it("returns null for a blank query", () => {
    expect(splitMatch("Black watch", " ")).toBeNull();
  });
});
