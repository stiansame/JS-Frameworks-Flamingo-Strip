import { ProductCard } from "@/features/products/ProductCard";
import type { Product } from "@/lib/types";

// 2 columns on mobile, 3 from 640px, 4 from 1024px. 16px gap.
const GRID = "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className={GRID}>
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} eager={index < 4} />
        </li>
      ))}
    </ul>
  );
}

// Placeholder cards while products load.
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <>
      <p role="status" className="sr-only">
        Loading products...
      </p>
      <ul aria-hidden="true" className={`${GRID} motion-safe:animate-pulse`}>
        {Array.from({ length: count }, (_, index) => (
          <li
            key={index}
            className="overflow-hidden rounded-lg border border-line bg-surface"
          >
            <div className="aspect-square bg-line" />
            <div className="flex flex-col gap-2 p-3">
              <div className="h-3 w-4/5 rounded-full bg-line" />
              <div className="h-3 w-2/5 rounded-full bg-line" />
              <div className="h-3 w-1/2 rounded-full bg-line" />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
