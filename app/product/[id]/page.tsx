import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DiscountBadge } from "@/components/ui/DiscountBadge";
import { Rating } from "@/components/ui/Rating";
import { WasPrice } from "@/components/ui/WasPrice";
import { AddToCart } from "@/features/cart/AddToCart";
import { ReviewList } from "@/features/products/ReviewList";
import { ApiError, getProduct } from "@/lib/api";
import { formatPrice, getDiscountPercent } from "@/lib/price";
import type { Product } from "@/lib/types";

/** Tells Next.js to build no product pages in advance. Each one is built on its first visit and then cached. */
export function generateStaticParams() {
  // Without this, Next streams the skeleton first and an unknown ID answers 200 instead of 404.
  return [];
}

/**
 * Fetches the product, or shows the 404 page when it does not exist.
 *
 * @param id - The product ID from the URL.
 * @returns The product.
 * @throws Any other error, which ends up on the error page.
 */
async function loadProduct(id: string): Promise<Product> {
  try {
    return await getProduct(id);
  } catch (error) {
    // The API answers 404 for an unknown ID and 400 for one in the wrong format.
    if (
      error instanceof ApiError &&
      (error.status === 404 || error.status === 400)
    ) {
      notFound();
    }
    throw error;
  }
}

/** Uses the product's title and description as page title and description. */
export async function generateMetadata({
  params,
}: PageProps<"/product/[id]">): Promise<Metadata> {
  const { id } = await params;
  const { title, description } = await loadProduct(id);
  return { title, description };
}

/** `/product/<id>`: one product with image, price, quantity and reviews. */
export default async function ProductPage({
  params,
}: PageProps<"/product/[id]">) {
  const { id } = await params;
  const product = await loadProduct(id);
  const {
    title,
    description,
    image,
    price,
    discountedPrice,
    rating,
    tags,
    reviews,
  } = product;
  const discount = getDiscountPercent(price, discountedPrice);
  const category = tags[0];

  return (
    <div className="page-container py-6">
      <nav aria-label="Breadcrumb" className="mb-4 text-small text-ink-muted">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/" className="text-link hover:underline">
              Shop
            </Link>
          </li>
          {category && (
            <li className="before:mr-2 before:content-['/']">
              <Link
                href={{ pathname: "/", query: { tag: category } }}
                className="inline-block text-link first-letter:uppercase hover:underline"
              >
                {category}
              </Link>
            </li>
          )}
          <li aria-current="page" className="before:mr-2 before:content-['/']">
            {title}
          </li>
        </ol>
      </nav>

      <section
        aria-labelledby="product-title"
        className="grid gap-6 md:grid-cols-2 md:gap-8"
      >
        <div className="relative">
          <Image
            loading="eager"
            src={image.url}
            alt={image.alt || title}
            width={800}
            height={800}
            sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
            className="aspect-square w-full rounded-lg object-cover product-image"
          />
          {/* Hidden from screen readers, because the pill beside the price says the same. */}
          {discount > 0 && (
            <div aria-hidden="true" className="absolute top-3 left-3">
              <DiscountBadge percent={discount} />
            </div>
          )}
        </div>

        <div className="flex flex-col items-start gap-4">
          <ul aria-label="Tags" className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-link px-3 py-1 text-label text-link office:border-line office:text-ink-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
          <h1 id="product-title" className="font-heading text-h2 md:text-h1">
            {title}
          </h1>
          <Rating value={rating} />

          <div>
            <p className="flex flex-wrap items-baseline gap-3">
              <span className="font-heading text-h1 text-price">
                {formatPrice(discountedPrice)}
              </span>
              <WasPrice price={price} discountedPrice={discountedPrice} />
              {discount > 0 && (
                <span className="rounded-full bg-sale px-2 text-label font-bold text-on-sale">
                  −{discount}%<span className="sr-only"> off</span>
                </span>
              )}
            </p>
            {discount > 0 && (
              <p className="mt-2 text-small text-ok">
                You save {formatPrice(price - discountedPrice)}. Tell nobody.
              </p>
            )}
          </div>

          <p>{description}</p>
          <AddToCart product={product} />
        </div>
      </section>
      <section aria-labelledby="reviews" className="mt-8">
        <h2 id="reviews" className="mb-4 font-heading text-h3">
          Reviews ({reviews.length})
        </h2>
        <ReviewList reviews={reviews} />
      </section>
    </div>
  );
}
