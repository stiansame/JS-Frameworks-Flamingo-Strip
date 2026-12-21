// The home page's <h1>. Shared by the page and its loading UI, so both say the same.
export function HomeHeading({ showDeals }: { showDeals: boolean }) {
  return (
    <h1 className="font-heading text-h3">
      {showDeals ? "Midnight Markdown deals" : "Hot right now"}
    </h1>
  );
}
