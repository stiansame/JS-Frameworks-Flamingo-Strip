import { getProducts } from "@/lib/api";

// TEMPORARY: checks the API client against the real API (#7). Replaced by the product grid in #9.
export default async function Home() {
  const products = await getProducts();

  return (
    <div className="page-container">
      <h1>Flamingo Strip</h1>
      <p>
        {products.length} products. First: {products[0]?.title}
      </p>
    </div>
  );
}
