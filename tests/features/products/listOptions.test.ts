import { describe, expect, it } from "vitest";
import {
  filterProducts,
  listHref,
  parseListOptions,
  sortProducts,
  type ListOptions,
} from "@/features/products/listOptions";
import type { Product } from "@/lib/types";
import { makeProduct } from "@/tests/makeProduct";

const watch = makeProduct({
  title: "Black watch",
  price: 400,
  discountedPrice: 300,
  rating: 3,
  tags: ["accessories", "watches"],
}); // on sale, low rating
const bag = makeProduct({
  title: "Red bag",
  price: 760,
  discountedPrice: 760,
  rating: 5,
}); // full price, top rated
const earrings = makeProduct({
  title: "Gold Earrings",
  price: 1000,
  discountedPrice: 800,
  rating: 4.6,
}); // on sale, top rated
const products = [watch, bag, earrings];

const defaults: ListOptions = {
  sort: "featured",
  onSale: false,
  topRated: false,
  tag: null,
};

/** The product titles, to compare order and content. */
const titles = (list: Product[]) => list.map((p) => p.title);

describe("parseListOptions", () => {
  it("gives the defaults for an empty URL", () => {
    expect(parseListOptions({})).toEqual(defaults);
  });

  it("reads sort, deals, rating and tag", () => {
    expect(
      parseListOptions({
        sort: "price-desc",
        deals: "1",
        rating: "4",
        tag: "perfume",
      }),
    ).toEqual({
      sort: "price-desc",
      onSale: true,
      topRated: true,
      tag: "perfume",
    });
  });

  it("falls back to the default for unknown or repeated values", () => {
    expect(
      parseListOptions({
        sort: "cheapest",
        deals: ["1", "1"],
        rating: "3",
        tag: "",
      }),
    ).toEqual(defaults);
  });
});

describe("listHref", () => {
  it("is / with only defaults", () => {
    expect(listHref(defaults)).toBe("/");
  });

  it("keeps deals=1 first, so the Deals menu link still matches", () => {
    expect(listHref({ ...defaults, onSale: true })).toBe("/?deals=1");
  });

  it("combines every option", () => {
    expect(
      listHref({
        sort: "name",
        onSale: true,
        topRated: true,
        tag: "skin care",
      }),
    ).toBe("/?deals=1&rating=4&tag=skin+care&sort=name");
  });
});

describe("filterProducts", () => {
  it("keeps everything without filters", () => {
    expect(filterProducts(products, defaults)).toEqual(products);
  });

  it("keeps only discounted products", () => {
    expect(
      titles(filterProducts(products, { ...defaults, onSale: true })),
    ).toEqual(["Black watch", "Gold Earrings"]);
  });

  it("keeps only products rated 4 or more", () => {
    expect(
      titles(filterProducts(products, { ...defaults, topRated: true })),
    ).toEqual(["Red bag", "Gold Earrings"]);
  });

  it("keeps only products with the tag", () => {
    expect(
      titles(filterProducts(products, { ...defaults, tag: "watches" })),
    ).toEqual(["Black watch"]);
    expect(filterProducts(products, { ...defaults, tag: "watch" })).toEqual([]);
  });

  it("combines filters", () => {
    expect(
      titles(
        filterProducts(products, { ...defaults, onSale: true, topRated: true }),
      ),
    ).toEqual(["Gold Earrings"]);
  });
});

describe("sortProducts", () => {
  it("keeps the API order for featured", () => {
    expect(sortProducts(products, "featured")).toEqual(products);
  });

  it("sorts by the price the customer pays", () => {
    expect(titles(sortProducts(products, "price-asc"))).toEqual([
      "Black watch",
      "Red bag",
      "Gold Earrings",
    ]);
    expect(titles(sortProducts(products, "price-desc"))).toEqual([
      "Gold Earrings",
      "Red bag",
      "Black watch",
    ]);
  });

  it("sorts by rating, highest first", () => {
    expect(titles(sortProducts(products, "rating"))).toEqual([
      "Red bag",
      "Gold Earrings",
      "Black watch",
    ]);
  });

  it("sorts by name A–Z", () => {
    expect(titles(sortProducts(products, "name"))).toEqual([
      "Black watch",
      "Gold Earrings",
      "Red bag",
    ]);
  });

  it("does not change the original list", () => {
    sortProducts(products, "name");
    expect(products).toEqual([watch, bag, earrings]);
  });
});
