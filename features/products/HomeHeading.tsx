type HomeHeadingProps = {
  showDeals: boolean;
  tag: string | null;
};

// The home page's <h1>. Shared by the page and its loading UI, so both say the same.
// The id names the product section on the page.
export function HomeHeading({ showDeals, tag }: HomeHeadingProps) {
  const all = showDeals ? "Midnight Markdown deals" : "Hot right now";
  const category = showDeals ? `${tag} deals` : tag;

  return (
    <h1
      id="products-title"
      className="font-heading text-h3 first-letter:uppercase"
    >
      {tag ? category : all}
    </h1>
  );
}
