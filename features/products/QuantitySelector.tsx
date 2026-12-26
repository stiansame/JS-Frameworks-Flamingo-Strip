"use client";

import { useState } from "react";

const BUTTON =
  "size-11 rounded-lg text-body font-bold text-link disabled:cursor-not-allowed disabled:text-ink-muted disabled:opacity-50";

// Minus, number and plus. Minus is disabled at 1, so the quantity never goes below it.
export function QuantitySelector() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div
      role="group"
      aria-label="Quantity"
      className="inline-flex items-center rounded-lg border border-line bg-sunk"
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity === 1}
        onClick={() => setQuantity((current) => current - 1)}
        className={BUTTON}
      >
        −
      </button>
      <output className="min-w-8 text-center font-bold">{quantity}</output>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => setQuantity((current) => current + 1)}
        className={BUTTON}
      >
        +
      </button>
    </div>
  );
}
