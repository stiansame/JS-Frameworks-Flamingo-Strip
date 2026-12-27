import { Rating } from "@/components/ui/Rating";
import type { Review } from "@/lib/types";

/**
 * Customer reviews with name, rating and text, or a message when there are none.
 * 1 column on mobile, 2 from 640px, 3 from 1024px.
 * Pink outline and glow like the header, a plain line in Office.
 */
export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return <p className="text-ink-muted">No reviews yet.</p>;
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map(({ id, username, rating, description }) => (
        <li
          key={id}
          className="rounded-lg border-2 border-primary bg-surface p-4 shadow-glow office:border office:border-line"
        >
          <div className="flex flex-wrap items-baseline gap-x-3">
            <p className="font-bold">{username}</p>
            <Rating value={rating} />
          </div>
          <p className="mt-2 text-small">{description}</p>
        </li>
      ))}
    </ul>
  );
}
