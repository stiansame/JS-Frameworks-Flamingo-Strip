/** Stars rounded to the nearest whole star plus the exact rating, or "No ratings yet" for 0. */
export function Rating({ value }: { value: number }) {
  if (value <= 0) {
    return <p className="text-small text-ink-muted">No ratings yet</p>;
  }

  const stars = Math.min(5, Math.round(value));

  return (
    <p className="text-small text-price">
      <span aria-hidden="true">
        {"★".repeat(stars)}
        {"☆".repeat(5 - stars)} {value}
      </span>
      <span className="sr-only">Rated {value} out of 5</span>
    </p>
  );
}
