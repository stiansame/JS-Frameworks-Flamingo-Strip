// 11-point star "Sale sticker" (54px, inner radius 78%).
const STAR =
  "polygon(50% 0%, 61% 13%, 77% 8%, 79% 24%, 95% 29%, 89% 44%, 99% 57%, 85% 66%, 88% 83%, 71% 83%, 64% 98%, 50% 89%, 36% 98%, 29% 83%, 12% 83%, 15% 66%, 1% 57%, 11% 44%, 5% 29%, 21% 24%, 23% 8%, 39% 13%)";

/** Sale sticker with the discount in percent. */
export function DiscountBadge({ percent }: { percent: number }) {
  return (
    <span className="block drop-shadow-sticker">
      <span
        className="flex size-13.5 -rotate-15 items-center justify-center bg-sale text-label font-bold text-on-sale"
        style={{ clipPath: STAR }}
      >
        −{percent}%<span className="sr-only"> off</span>
      </span>
    </span>
  );
}
