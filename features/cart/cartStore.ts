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
  /**
   * Adds a product. One that is already in the cart gets a higher quantity and the newest price,
   * not a second line.
   *
   * @param product - The product to add.
   * @param quantity - How many to add.
   */
  addItem: (product: Product, quantity: number) => void;
  /**
   * Sets the quantity of one line. Removing a line is the job of `removeItem`.
   *
   * @param id - The product ID of the line.
   * @param quantity - The new quantity. Anything below 1 becomes 1.
   */
  updateQuantity: (id: string, quantity: number) => void;
  /**
   * Removes one line, whatever its quantity.
   *
   * @param id - The product ID of the line.
   */
  removeItem: (id: string) => void;
  /** Empties the cart. */
  clearCart: () => void;
}

/** The cart. Saved in localStorage, so it survives a reload. */
export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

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

/**
 * Counts the products in the cart.
 *
 * @param items - The cart lines.
 * @returns The sum of the quantities.
 */
export function getCartCount(items: CartItem[]): number {
  return items.reduce((sum, { quantity }) => sum + quantity, 0);
}

/**
 * Calculates what the customer pays.
 *
 * @param items - The cart lines.
 * @returns The total in dollars, after discounts.
 */
export function getCartTotal(items: CartItem[]): number {
  return items.reduce(
    (sum, { discountedPrice, quantity }) => sum + discountedPrice * quantity,
    0,
  );
}

/**
 * Calculates how much the discounts take off the original prices.
 *
 * @param items - The cart lines.
 * @returns The savings in dollars, or 0 when nothing is on sale.
 */
export function getCartSavings(items: CartItem[]): number {
  return items.reduce(
    (sum, { price, discountedPrice, quantity }) =>
      sum + (price - discountedPrice) * quantity,
    0,
  );
}
