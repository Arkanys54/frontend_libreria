import type { Review } from "@/types";
import { EmptyState } from "@/components/ui/EmptyState";
import { ReviewItem } from "@/components/reviews/ReviewItem";

/** Lista de reseñas de otros usuarios (la propia se muestra por separado). */
export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return <EmptyState>Todavía no hay reseñas. ¡Sé el primero en opinar!</EmptyState>;
  }

  return (
    <ul className="space-y-3">
      {reviews.map((review) => (
        <li key={review.id}>
          <ReviewItem review={review} />
        </li>
      ))}
    </ul>
  );
}
