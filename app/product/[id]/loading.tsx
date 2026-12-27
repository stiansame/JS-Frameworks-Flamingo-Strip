/** Shown while a product page loads. Same columns as the page, so nothing jumps when it arrives. */
export default function ProductLoading() {
  return (
    <div className="page-container py-6">
      <p role="status" className="sr-only">
        Loading product...
      </p>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="mb-4 h-5 w-48 rounded-full bg-line" />
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <div className="aspect-square rounded-lg bg-line" />
          <div className="flex flex-col gap-4">
            <div className="h-6 w-32 rounded-full bg-line" />
            <div className="h-9 w-3/4 rounded-full bg-line" />
            <div className="h-5 w-24 rounded-full bg-line" />
            <div className="h-9 w-40 rounded-full bg-line" />
            <div className="h-5 w-full rounded-full bg-line" />
            <div className="h-11 w-32 rounded-lg bg-line" />
          </div>
        </div>
      </div>
    </div>
  );
}
