import { formatPrice, getDiscountPercent } from "@/lib/price";

type WasPriceProps = {
  price: number;
  discountedPrice: number;
};

/**
 * The original price struck through. Shows nothing when the product is not on sale.
 * The size comes from the text around it.
 */
export function WasPrice({ price, discountedPrice }: WasPriceProps) {
  if (getDiscountPercent(price, discountedPrice) === 0) return null;

  return (
    <span className="text-ink-muted line-through">
      <span className="sr-only">Was </span>
      {formatPrice(price)}
    </span>
  );
}
