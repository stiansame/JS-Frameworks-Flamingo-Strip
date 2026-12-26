import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  getCartCount,
  getCartSavings,
  getCartTotal,
  useCartStore,
} from "@/features/cart/cartStore";
import type { Product } from "@/lib/types";

// Node has no window. persist looks for localStorage when the store is imported,
// so this stand-in has to be in place before the imports run.
const storage = vi.hoisted(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {
    localStorage: {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => data.set(key, value),
      removeItem: (key: string) => data.delete(key),
    },
  });
  return data;
});

function product(
  title: string,
  price: number,
  discountedPrice: number,
): Product {
  return {
    id: title,
    title,
    price,
    discountedPrice,
    description: "",
    image: { url: "", alt: "" },
    rating: 0,
    tags: [],
    reviews: [],
  };
}

const watch = product("Black watch", 400, 300); // on sale
const bag = product("Red bag", 760, 760); // full price

const { addItem, updateQuantity, removeItem, clearCart } =
  useCartStore.getState();
const items = () => useCartStore.getState().items;
const lines = () => items().map(({ id, quantity }) => [id, quantity]);

beforeEach(() => clearCart());

describe("addItem", () => {
  it("adds a new line with the chosen quantity", () => {
    addItem(watch, 2);
    addItem(bag, 1);
    expect(lines()).toEqual([
      ["Black watch", 2],
      ["Red bag", 1],
    ]);
  });

  it("increases the quantity when the product is already in the cart", () => {
    addItem(watch, 1);
    addItem(watch, 3);
    expect(lines()).toEqual([["Black watch", 4]]);
  });

  it("uses the newest price when the product is added again", () => {
    addItem(watch, 1);
    addItem({ ...watch, discountedPrice: 250 }, 1);
    expect(getCartTotal(items())).toBe(500);
  });

  it("stores only what the cart shows", () => {
    addItem(watch, 1);
    expect(items()).toEqual([
      {
        id: "Black watch",
        title: "Black watch",
        image: { url: "", alt: "" },
        price: 400,
        discountedPrice: 300,
        quantity: 1,
      },
    ]);
  });
});

describe("updateQuantity", () => {
  it("changes only the given line", () => {
    addItem(watch, 1);
    addItem(bag, 1);
    updateQuantity(watch.id, 5);
    expect(lines()).toEqual([
      ["Black watch", 5],
      ["Red bag", 1],
    ]);
  });

  it("never goes below 1", () => {
    addItem(watch, 2);
    updateQuantity(watch.id, 0);
    expect(lines()).toEqual([["Black watch", 1]]);
  });
});

describe("removeItem and clearCart", () => {
  it("removes only the given line", () => {
    addItem(watch, 2);
    addItem(bag, 1);
    removeItem(watch.id);
    expect(lines()).toEqual([["Red bag", 1]]);
  });

  it("empties the cart", () => {
    addItem(watch, 2);
    addItem(bag, 1);
    clearCart();
    expect(items()).toEqual([]);
  });
});

describe("count, total and savings", () => {
  it("adds up every line, using the price the customer pays", () => {
    addItem(watch, 2);
    addItem(bag, 1);
    expect(getCartCount(items())).toBe(3);
    expect(getCartTotal(items())).toBe(1360); // 2 × 300 + 760
    expect(getCartSavings(items())).toBe(200); // 2 × (400 − 300)
  });

  it("is 0 for an empty cart", () => {
    expect(getCartCount([])).toBe(0);
    expect(getCartTotal([])).toBe(0);
    expect(getCartSavings([])).toBe(0);
  });
});

describe("persist", () => {
  it("brings the cart back after a reload", async () => {
    addItem(watch, 2);
    const saved = storage.get("cart")!;

    // A reload starts with an empty store, while localStorage keeps its content.
    clearCart();
    storage.set("cart", saved);
    await useCartStore.persist.rehydrate();

    expect(lines()).toEqual([["Black watch", 2]]);
  });
});
