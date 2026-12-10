import Link from "next/link";
import { ProductGrid } from "@/features/products/ProductGrid";
import { getProducts } from "@/lib/api";
import { getDiscountPercent } from "@/lib/price";
import { MidnightBanner } from "@/features/products/MidnightBanner";

type HomeProps = {
  searchParams: Promise<{ deals?: string | string[] }>;
};

// "/" shows every product. "/?deals=1" (Deals in the menu) shows only discounted ones.
export default async function Home({ searchParams }: HomeProps) {
  const [{ deals }, products] = await Promise.all([
    searchParams,
    getProducts(),
  ]);
  const showDeals = deals === "1";
  const shown = showDeals
    ? products.filter(
        (product) =>
          getDiscountPercent(product.price, product.discountedPrice) > 0,
      )
    : products;

  return (
    <div className="page-container py-6">
      {!showDeals && <MidnightBanner />}
      <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-2">
        <h1 className="font-heading text-h3">
          {showDeals ? "Midnight Markdown deals" : "Hot right now"}
        </h1>
        <p className="text-small text-ink-muted">{shown.length} products</p>
        {showDeals && (
          <Link
            href="/"
            className="ml-auto inline-flex min-h-10 items-center rounded-lg border-2 border-link px-4 text-label font-bold text-link hover:bg-surface"
          >
            Show all
          </Link>
        )}
      </div>
      <ProductGrid products={shown} />
    </div>
  );
}
