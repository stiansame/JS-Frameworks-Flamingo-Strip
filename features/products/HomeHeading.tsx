type HomeHeadingProps = {
  id?: string;
  showDeals: boolean;
  tag: string | null;
};

/** The home page's `<h1>`. Shared by the page and its loading UI, so both say the same. */
export function HomeHeading({ id, showDeals, tag }: HomeHeadingProps) {
  const all = showDeals ? "Midnight Markdown deals" : "Hot right now";
  const category = showDeals ? `${tag} deals` : tag;

  return (
    <h1 id={id} className="font-heading text-h3 first-letter:uppercase">
      {tag ? category : all}
    </h1>
  );
}
