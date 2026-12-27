"use client";

import { useEffect } from "react";
import { useCartStore } from "@/features/cart/cartStore";

/**
 * Empties the cart when the page it sits on opens. Shows nothing itself,
 * so the rest of the page can stay a server component.
 */
export function ClearCart() {
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return null;
}
