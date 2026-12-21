"use client";

import { ErrorMessage } from "@/components/ui/ErrorMessage";

// Shown when a page throws, for example when the API is down. Replaced by the custom error page later.
export default function ErrorPage() {
  return (
    <div className="page-container py-6">
      <h1 className="mb-4 font-heading text-h3">Something went wrong</h1>
      <ErrorMessage>
        We could not load this page. Please try again later.
      </ErrorMessage>
    </div>
  );
}
