"use client";

import { ErrorMessage } from "@/components/ui/ErrorMessage";

// Shown when a page throws, for example when the API is down.
export default function ErrorPage() {
  return (
    <div className="page-container py-6">
      <ErrorMessage>
        Something went wrong while loading this page. Please try again later.
      </ErrorMessage>
    </div>
  );
}
