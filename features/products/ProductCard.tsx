import Image from "next/image";
import Link from "next/link";
import { DiscountBadge } from "@/components/ui/DiscountBadge";
import { Rating } from "@/components/ui/Rating";
import { formatPrice, getDiscountPercent } from "@/lib/price";
import type { Product } from "@/lib/types";

// One product in the grid. The whole card links to the product page.
export function ProductCard({
  product,
  eager = false,
}: {
  product: Product;
  eager?: boolean;
}) {
  const { id, title, image, price, discountedPrice, rating } = product;
  const discount = getDiscountPercent(price, discountedPrice);

  return (
    <Link
      href={`/product/${id}`}
      className="relative flex flex-col overflow-hidden rounded-lg border border-line bg-surface hover:border-link"
    >
      <Image
        loading={eager ? "eager" : "lazy"}
        src={image.url}
        alt={image.alt || title}
        width={400}
        height={400}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
        className="aspect-square w-full object-cover"
      />

      <div className="flex flex-col gap-1 px-3 pt-2.5 pb-3">
        <h3 className="text-body font-bold">{title}</h3>
        <p className="flex items-baseline gap-2">
          <span className="text-card font-bold text-price">
            {formatPrice(discountedPrice)}
          </span>
          {discount > 0 && (
            <span className="text-small text-ink-muted line-through">
              <span className="sr-only">Was </span>
              {formatPrice(price)}
            </span>
          )}
        </p>
        <Rating value={rating} />
      </div>

      {discount > 0 && (
        <div className="absolute top-2 left-2">
          <DiscountBadge percent={discount} />
        </div>
      )}
    </Link>
  );
}
