import { ProductGrid } from "@/features/products/ProductGrid";
import { getProducts } from "@/lib/api";

// Products rarely change, so the page is built once and refreshed at most every hour (ISR).
export const revalidate = 3600;

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="page-container py-6">
      <div className="mb-4 flex items-baseline justify-between">
        <h1 className="font-heading text-h3">Hot right now</h1>
        <p className="text-small text-ink-muted">{products.length} products</p>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
