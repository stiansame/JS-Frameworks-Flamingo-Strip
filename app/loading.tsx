"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { HomeHeading } from "@/features/products/HomeHeading";
import { ProductGridSkeleton } from "@/features/products/ProductGrid";

// Reads the deals filter from the URL, so the heading matches the page that is loading.
function LoadingHeading() {
  return <HomeHeading showDeals={useSearchParams().get("deals") === "1"} />;
}

// Shown while the home page fetches products. Next wraps the page in Suspense with this as fallback.
// useSearchParams needs its own Suspense, or the build fails on static pages.
export default function Loading() {
  return (
    <div className="page-container py-6">
      <div className="mb-4">
        <Suspense fallback={<HomeHeading showDeals={false} />}>
          <LoadingHeading />
        </Suspense>
      </div>
      <ProductGridSkeleton />
    </div>
  );
}
