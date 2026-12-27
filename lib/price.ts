// Price helpers. All prices in the shop are shown in US dollars.

// Created once, because building a formatter is slow and it runs on every card.
const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/**
 * Formats an amount as US dollars.
 *
 * @param amount - The amount in dollars, for example 2079.99.
 * @returns The text to show, for example "$2,079.99".
 */
export function formatPrice(amount: number): string {
  return usd.format(amount);
}

/**
 * Calculates the discount in percent.
 *
 * @param price - The original price.
 * @param discountedPrice - The price the customer pays.
 * @returns A whole number, or 0 when the product is not on sale or the price is invalid.
 */
export function getDiscountPercent(
  price: number,
  discountedPrice: number,
): number {
  if (price <= 0 || discountedPrice >= price) return 0;
  return Math.round((1 - discountedPrice / price) * 100);
}
