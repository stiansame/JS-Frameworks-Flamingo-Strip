import type { Metadata } from "next";
import { CartView } from "@/features/cart/CartView";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review your cart and check out.",
};

/** `/cart`: the cart itself is only in the browser, so `CartView` does the rest. */
export default function CartPage() {
  return (
    <div className="page-container py-6">
      <CartView />
    </div>
  );
}
