"use client";

import { useState } from "react";
import { useCartStore } from "@/features/cart/cartStore";
import { showCartToast } from "@/features/cart/cartToast";
import { QuantitySelector } from "@/features/products/QuantitySelector";
import type { Product } from "@/lib/types";

/** Quantity and button on the product page. Adds the chosen quantity to the cart. */
export function AddToCart({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  /** Adds the chosen quantity to the cart and shows the toast. */
  function handleAdd() {
    addItem(product, quantity);
    showCartToast(product.title, "added");
  }

  return (
    <div className="flex w-full flex-wrap gap-3">
      <QuantitySelector quantity={quantity} onChange={setQuantity} />
      <button
        type="button"
        onClick={handleAdd}
        className="button-primary flex-1 md:flex-none"
      >
        Add to cart
      </button>
    </div>
  );
}
