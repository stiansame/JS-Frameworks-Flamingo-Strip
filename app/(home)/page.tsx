import Link from "next/link";
import { ProductGrid } from "@/features/products/ProductGrid";
import { getProducts } from "@/lib/api";
import { MidnightBanner } from "@/features/products/MidnightBanner";
import { HeroCarousel } from "@/features/products/HeroCarousel";
import { HomeHeading } from "@/features/products/HomeHeading";
import {
  filterProducts,
  listHref,
  parseListOptions,
  sortProducts,
  type SearchParams,
} from "@/features/products/listOptions";
import { ProductToolbar } from "@/features/products/ProductToolbar";
import { ProductSearch } from "@/features/search/ProductSearch";

type HomeProps = {
  searchParams: Promise<SearchParams>;
};

/**
 * `/`: the home page, with search, hero, banner and the product grid.
 *
 * Filters and sorting come from the URL: `/?deals=1` (Deals in the menu and the On sale filter) shows
 * only discounted products, `?rating=4` only top rated, `?tag=perfume` (the category link on a product
 * page) one category, `?sort=…` the order.
 *
 * The hero shows products rated 5, and only while no filter is active.
 */
export default async function Home({ searchParams }: HomeProps) {
  const [params, products] = await Promise.all([searchParams, getProducts()]);
  const options = parseListOptions(params);
  const shown = sortProducts(filterProducts(products, options), options.sort);
  const filtered = options.onSale || options.topRated || options.tag;
  const heroProducts = products.filter((product) => product.rating === 5);

  return (
    <div className="page-container py-6">
      <div className="mb-6 flex gap-2">
        <ProductSearch products={products} />
        <ProductToolbar options={options} />
      </div>
      {!filtered && heroProducts.length > 0 && (
        <HeroCarousel products={heroProducts} />
      )}
      {!options.onSale && <MidnightBanner />}
      <section aria-labelledby="products-title">
        <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-2">
          {/* Only here, not in the loading UI: both are in the HTML from the server. */}
          <HomeHeading
            id="products-title"
            showDeals={options.onSale}
            tag={options.tag}
          />
          <p className="text-small text-ink-muted">{shown.length} products</p>
          {filtered && (
            <Link
              href={listHref({
                ...options,
                onSale: false,
                topRated: false,
                tag: null,
              })}
              className="ml-auto button-outline min-h-10 px-4"
            >
              Show all
            </Link>
          )}
        </div>
        <ProductGrid products={shown} />
      </section>
    </div>
  );
}
