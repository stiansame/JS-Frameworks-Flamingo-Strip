import type { Metadata } from "next";
import Link from "next/link";
import { CheckIcon } from "@/components/ui/icons";
import { ClearCart } from "@/features/cart/ClearCart";

export const metadata: Metadata = { title: "Order confirmed" };

// "/checkout/success": thanks the customer and empties the cart.
// The order number is the same for everyone, because no real order is placed.
export default function CheckoutSuccessPage() {
  return (
    <div className="page-container flex flex-col items-center py-8 text-center">
      <ClearCart />
      <div className="mb-4 flex size-24 items-center justify-center rounded-full bg-linear-to-b from-deal-end via-deal-mid to-deal-start text-on-primary shadow-glow office:bg-primary office:bg-none">
        <CheckIcon className="size-12" />
      </div>
      <h1 className="font-heading text-h2">Deal closed.</h1>
      <p className="my-4 max-w-sm">
        Your order is on its way, no paperwork, no follow-up questions. The cart
        has been emptied.
      </p>
      <p className="mb-5 text-small text-link">Order #FS-1986-0412</p>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 text-label font-bold text-on-primary shadow-glow"
      >
        Back to the shop
      </Link>
    </div>
  );
}
