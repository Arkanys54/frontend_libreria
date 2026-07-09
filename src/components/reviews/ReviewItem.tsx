import type { Review } from "@/types";
import { StarRating } from "@/components/ui/StarRating";
import { formatDate } from "@/utils/format";

interface ReviewItemProps {
  review: Review;
  isOwn?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function ReviewItem({ review, isOwn = false, onEdit, onDelete }: ReviewItemProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-medium text-slate-900">{review.userDisplayName}</p>
          <StarRating value={review.rating} size="sm" />
        </div>
        <time className="text-xs text-slate-400" dateTime={review.createdAt}>
          {formatDate(review.createdAt)}
          {review.updatedAt && " (editada)"}
        </time>
      </div>
      <p className="mt-2 whitespace-pre-line text-sm text-slate-700">{review.comment}</p>
      {isOwn && (
        <div className="mt-3 flex gap-3 text-sm">
          <button onClick={onEdit} className="font-medium text-primary-600 hover:underline">
            Editar
          </button>
          <button onClick={onDelete} className="font-medium text-red-600 hover:underline">
            Eliminar
          </button>
        </div>
      )}
    </div>
  );
}
