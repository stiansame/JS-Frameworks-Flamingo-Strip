import Image from "next/image";
import Link from "next/link";
import { DiscountBadge } from "@/components/ui/DiscountBadge";
import { Rating } from "@/components/ui/Rating";
import { formatPrice, getDiscountPercent } from "@/lib/price";
import type { Product } from "@/lib/types";

// One product in the grid. The whole card links to the product page.
// The image has an empty alt: the title already names the link, so screen readers would hear it twice.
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
      className="group relative flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition duration-150 ease-out hover:border-link hover:shadow-lift motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-103"
    >
      {/* The wrapper crops the image, so the hover zoom stays inside its frame. */}
      <div className="overflow-hidden office:border-b office:border-line">
        <Image
          loading={eager ? "eager" : "lazy"}
          src={image.url}
          alt=""
          width={400}
          height={400}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="aspect-square w-full object-cover product-image transition duration-150 ease-out motion-safe:group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col gap-1 px-3 pt-2.5 pb-3">
        <h2 title={title} className="truncate text-body font-bold">
          {title}
        </h2>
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
