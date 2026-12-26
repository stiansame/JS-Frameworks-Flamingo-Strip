import Link from "next/link";
import { ProductGrid } from "@/features/products/ProductGrid";
import { getProducts } from "@/lib/api";
import { MidnightBanner } from "@/features/products/MidnightBanner";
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

// "/" shows every product. Filters and sorting come from the URL: "/?deals=1" (Deals in the menu
// and the On sale filter) shows only discounted products, "?rating=4" only top rated, "?tag=perfume"
// (the category link on a product page) one category, "?sort=…" the order.
export default async function Home({ searchParams }: HomeProps) {
  const [params, products] = await Promise.all([searchParams, getProducts()]);
  const options = parseListOptions(params);
  const shown = sortProducts(filterProducts(products, options), options.sort);
  const filtered = options.onSale || options.topRated || options.tag;

  return (
    <div className="page-container py-6">
      <div className="mb-6 flex gap-2">
        <ProductSearch products={products} />
        <ProductToolbar options={options} />
      </div>
      {!options.onSale && <MidnightBanner />}
      <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-2">
        <HomeHeading showDeals={options.onSale} tag={options.tag} />
        <p className="text-small text-ink-muted">{shown.length} products</p>
        {filtered && (
          <Link
            href={listHref({
              ...options,
              onSale: false,
              topRated: false,
              tag: null,
            })}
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
