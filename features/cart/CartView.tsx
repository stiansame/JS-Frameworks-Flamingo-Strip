"use client";

import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import { CartLine } from "@/features/cart/CartLine";
import { getCartCount, useCartStore } from "@/features/cart/cartStore";
import { CartSummary } from "@/features/cart/CartSummary";

const subscribe = () => () => {};

// The whole cart: loading, empty, or lines with a summary.
export function CartView() {
  const items = useCartStore((state) => state.items);
  // False on the server, which cannot read localStorage, and true in the browser.
  // Without it, a full cart would show as empty for a moment on every reload.
  const loaded = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const count = getCartCount(items);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The Remove button disappears with its line, so keyboard focus moves to the heading.
  // preventScroll keeps the page still for mouse and touch users.
  function focusHeading() {
    headingRef.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-baseline gap-x-3">
        <h1 ref={headingRef} tabIndex={-1} className="font-heading text-h3">
          Your cart
        </h1>
        {count > 0 && (
          <p className="text-small text-ink-muted">
            {count} {count === 1 ? "item" : "items"}
          </p>
        )}
      </div>

      {!loaded ? (
        <p role="status">Loading your cart...</p>
      ) : (
        <div className="grid items-start gap-6 md:grid-cols-[1fr_18.75rem]">
          <div>
            {count === 0 ? (
              <p className="mb-4">Your cart is empty.</p>
            ) : (
              <ul className="mb-4 flex flex-col gap-3">
                {items.map((item) => (
                  <CartLine key={item.id} item={item} onRemove={focusHeading} />
                ))}
              </ul>
            )}
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-lg border-2 border-link px-5 text-label font-bold text-link hover:bg-surface"
            >
              ← Keep shopping
            </Link>
          </div>
          {count > 0 && <CartSummary items={items} />}
        </div>
      )}
    </>
  );
}
