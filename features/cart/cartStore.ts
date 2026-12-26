import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/types";

/** One line in the cart: what the cart shows of a product, plus how many. */
export interface CartItem extends Pick<
  Product,
  "id" | "title" | "image" | "price" | "discountedPrice"
> {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

/** The cart. Saved in localStorage, so it survives a reload. */
export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      // A product already in the cart gets a higher quantity and the newest price, not a second line.
      addItem: ({ id, title, image, price, discountedPrice }, quantity) =>
        set(({ items }) => {
          const existing = items.find((item) => item.id === id);
          const line: CartItem = {
            id,
            title,
            image,
            price,
            discountedPrice,
            quantity: (existing?.quantity ?? 0) + quantity,
          };
          return {
            items: existing
              ? items.map((item) => (item.id === id ? line : item))
              : [...items, line],
          };
        }),

      // Never below 1. Removing a line is removeItem's job.
      updateQuantity: (id, quantity) =>
        set(({ items }) => ({
          items: items.map((item) =>
            item.id === id
              ? { ...item, quantity: Math.max(1, quantity) }
              : item,
          ),
        })),

      removeItem: (id) =>
        set(({ items }) => ({ items: items.filter((item) => item.id !== id) })),

      clearCart: () => set({ items: [] }),
    }),
    { name: "cart" },
  ),
);

/** Number of products in the cart, counting quantities. */
export function getCartCount(items: CartItem[]): number {
  return items.reduce((sum, { quantity }) => sum + quantity, 0);
}

/** What the customer pays. */
export function getCartTotal(items: CartItem[]): number {
  return items.reduce(
    (sum, { discountedPrice, quantity }) => sum + discountedPrice * quantity,
    0,
  );
}

/** How much the discounts take off the original prices. */
export function getCartSavings(items: CartItem[]): number {
  return items.reduce(
    (sum, { price, discountedPrice, quantity }) =>
      sum + (price - discountedPrice) * quantity,
    0,
  );
}
