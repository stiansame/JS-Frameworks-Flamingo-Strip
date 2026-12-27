import type { Metadata } from "next";
import { SuccessMessage } from "@/components/ui/SuccessMessage";
import { ClearCart } from "@/features/cart/ClearCart";

export const metadata: Metadata = {
  title: "Order confirmed",
  description: "Your order is confirmed.",
};

/**
 * `/checkout/success`: thanks the customer and empties the cart.
 * The order number is the same for everyone, because no real order is placed.
 */
export default function CheckoutSuccessPage() {
  return (
    <>
      <ClearCart />
      <SuccessMessage title="Deal closed.">
        <p>
          Your order is on its way!
          <br />
          No paperwork, no follow-up questions. <br />
          The cart has been emptied.
        </p>
        <p className="text-small text-link">Order #FS-1986-0412</p>
      </SuccessMessage>
    </>
  );
}
