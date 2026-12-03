import { describe, expect, it } from "vitest";
import { formatPrice, getDiscountPercent } from "@/lib/price";

describe("formatPrice", () => {
  it("adds the dollar sign and a thousands separator", () => {
    expect(formatPrice(2079.99)).toBe("$2,079.99");
  });

  it("always shows two decimals", () => {
    expect(formatPrice(5)).toBe("$5.00");
  });
});

describe("getDiscountPercent", () => {
  it("returns the rounded discount in percent", () => {
    expect(getDiscountPercent(2599.99, 2079.99)).toBe(20);
  });

  it("returns 0 when the product is not on sale", () => {
    expect(getDiscountPercent(100, 100)).toBe(0);
  });

  it("returns 0 for an invalid price instead of dividing by zero", () => {
    expect(getDiscountPercent(0, 0)).toBe(0);
  });
});
