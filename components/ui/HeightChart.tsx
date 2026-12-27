const HEIGHTS = ["7'0", "6'0", "5'0", "4'0", "3'0"];

/**
 * The police line-up wall with height lines, behind the hero and the flamingo on the error pages.
 * Fills its parent, which must be `relative` and `isolate`.
 */
export function HeightChart() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-20 flex flex-col justify-around bg-wall text-left text-small font-bold text-on-wall"
    >
      {HEIGHTS.map((height) => (
        <span key={height} className="border-b border-on-wall/40 pl-3">
          {height}
        </span>
      ))}
    </div>
  );
}
