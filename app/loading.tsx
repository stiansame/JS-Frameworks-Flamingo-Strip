import { ProductGridSkeleton } from "@/features/products/ProductGrid";

// Shown while the home page fetches products. Next wraps the page in Suspense with this as fallback.
export default function Loading() {
  return (
    <div className="page-container py-6">
      <h1 className="mb-4 font-heading text-h3">Hot right now</h1>
      <ProductGridSkeleton />
    </div>
  );
}
