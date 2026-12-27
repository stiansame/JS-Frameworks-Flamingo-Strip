"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { HomeHeading } from "@/features/products/HomeHeading";
import { ProductGridSkeleton } from "@/features/products/ProductGrid";

/** Reads the deals and tag filters from the URL, so the heading matches the page that is loading. */
function LoadingHeading() {
  const params = useSearchParams();
  return (
    <HomeHeading
      showDeals={params.get("deals") === "1"}
      tag={params.get("tag")}
    />
  );
}

/** Shown while the home page fetches products. Next wraps the page in Suspense with this as fallback. */
export default function Loading() {
  return (
    <div className="page-container py-6">
      <div className="mb-4">
        {/* useSearchParams needs its own Suspense, or the build fails on static pages. */}
        <Suspense fallback={<HomeHeading showDeals={false} tag={null} />}>
          <LoadingHeading />
        </Suspense>
      </div>
      <ProductGridSkeleton />
    </div>
  );
}
