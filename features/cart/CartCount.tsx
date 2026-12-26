"use client";

import { getCartCount, useCartStore } from "@/features/cart/cartStore";

// Number on the cart icon in the header. Hidden when the cart is empty.
export function CartCount() {
  const count = useCartStore((state) => getCartCount(state.items));
  if (count === 0) return null;

  return (
    <span className="absolute -top-1 -right-1 h-5.5 min-w-5.5 rounded-full bg-primary px-1.5 text-center text-label leading-5.5 font-bold text-on-primary">
      {count}
    </span>
  );
}
