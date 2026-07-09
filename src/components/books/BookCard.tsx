import { Link } from "react-router-dom";
import type { BookListItem } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";

export function BookCard({ book }: { book: BookListItem }) {
  return (
    <Link
      to={`/books/${book.id}`}
      className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
    >
      <Badge>{book.categoryName}</Badge>
      <h3 className="mt-2 text-base font-semibold text-slate-900">{book.title}</h3>
      <p className="text-sm text-slate-600">{book.author}</p>
      <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
        <StarRating value={book.averageRating} size="sm" />
        <span>
          {book.reviewCount > 0
            ? `${book.averageRating.toFixed(1)} (${book.reviewCount})`
            : "Sin reseñas"}
        </span>
      </div>
    </Link>
  );
}
