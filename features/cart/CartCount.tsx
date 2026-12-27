"use client";

import { useEffect } from "react";
import { getCartCount, useCartStore } from "@/features/cart/cartStore";

/**
 * Number on the cart icon in the header. Hidden when the cart is empty.
 * It is on every page, so it also keeps the cart in step with other open tabs.
 */
export function CartCount() {
  const count = useCartStore((state) => getCartCount(state.items));

  // The browser sends "storage" to the other tabs when one tab saves the cart.
  // Without this, each tab would overwrite what the others added.
  useEffect(() => {
    /** Reads the cart again when another tab has saved it. */
    function syncCart(event: StorageEvent) {
      if (event.key === useCartStore.persist.getOptions().name) {
        useCartStore.persist.rehydrate();
      }
    }

    window.addEventListener("storage", syncCart);
    return () => window.removeEventListener("storage", syncCart);
  }, []);

  if (count === 0) return null;

  return (
    <span className="absolute -top-1 -right-1 h-5.5 min-w-5.5 rounded-full bg-primary px-1.5 text-center text-label leading-5.5 font-bold text-on-primary">
      {count}
    </span>
  );
}
