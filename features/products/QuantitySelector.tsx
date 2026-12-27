"use client";

const BUTTON =
  "size-11 rounded-lg text-body font-bold text-link disabled:cursor-not-allowed disabled:text-ink-muted disabled:opacity-50";

/**
 * Minus, number and plus. Minus is disabled at 1, so the quantity never goes below it.
 * The number belongs to the parent, which needs it to update the cart.
 */
export function QuantitySelector({
  quantity,
  onChange,
}: {
  quantity: number;
  onChange: (quantity: number) => void;
}) {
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
        onClick={() => onChange(quantity - 1)}
        className={BUTTON}
      >
        −
      </button>
      <output className="min-w-8 text-center font-bold">{quantity}</output>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(quantity + 1)}
        className={BUTTON}
      >
        +
      </button>
    </div>
  );
}
