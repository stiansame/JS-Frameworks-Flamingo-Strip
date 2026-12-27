import Link from "next/link";

/**
 * Sale banner on the home page, from 768px. On mobile the hero takes its place.
 * Same colours in Strip and Office.
 */
export function MidnightBanner() {
  // <aside>, because it is a promotion beside the page content, not part of it.
  return (
    <aside className="mb-6 hidden flex-wrap items-center justify-between gap-4 rounded-lg bg-linear-100 from-deal-start via-deal-mid via-60% to-deal-end p-5 text-on-deal md:flex">
      <div>
        <p className="font-heading text-h2">Midnight Markdown</p>
        <p className="font-bold">Prices so low they should be investigated.</p>
      </div>
      <Link
        href="/?deals=1"
        className="inline-flex min-h-11 items-center rounded-lg bg-on-deal px-5 text-label font-bold text-deal-end focus-visible:outline-on-deal"
      >
        Shop the deals
      </Link>
    </aside>
  );
}
