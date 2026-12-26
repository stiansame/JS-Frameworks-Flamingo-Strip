import Link from "next/link";
import {
  getCartSavings,
  getCartTotal,
  type CartItem,
} from "@/features/cart/cartStore";
import { formatPrice } from "@/lib/price";

// Prices for the whole cart and the way to checkout. Only shown when the cart has items.
export function CartSummary({ items }: { items: CartItem[] }) {
  const total = getCartTotal(items);
  const savings = getCartSavings(items);

  return (
    <section
      aria-labelledby="summary"
      className="rounded-lg border border-primary bg-surface p-4 shadow-glow office:border-line"
    >
      <h2 id="summary" className="mb-3 font-heading text-h3">
        Summary
      </h2>
      <dl className="mb-4 grid grid-cols-[1fr_auto] gap-y-2 text-small [&>dd]:text-right">
        <dt>Subtotal</dt>
        <dd>{formatPrice(total + savings)}</dd>
        {savings > 0 && (
          <>
            <dt className="text-ok">Discounts</dt>
            <dd className="text-ok">−{formatPrice(savings)}</dd>
          </>
        )}
        <dt>Shipping</dt>
        <dd>Free, no questions</dd>
        <dt className="border-t border-dashed border-line pt-3 font-heading text-h3 text-price">
          Total
        </dt>
        <dd className="border-t border-dashed border-line pt-3 font-heading text-h3 text-price">
          {formatPrice(total)}
        </dd>
      </dl>
      <Link
        href="/checkout/success"
        className="flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 text-label font-bold text-on-primary shadow-glow"
      >
        Checkout
      </Link>
    </section>
  );
}
