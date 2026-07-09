import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "@/auth/AuthContext";
import { useBook } from "@/hooks/useBooks";
import { useReviewMutations, useReviews } from "@/hooks/useReviews";
import { getApiErrorMessage } from "@/services/api";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { StarRating } from "@/components/ui/StarRating";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { Spinner } from "@/components/ui/Spinner";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { ReviewItem } from "@/components/reviews/ReviewItem";
import { ReviewList } from "@/components/reviews/ReviewList";

export function BookDetailPage() {
  const { id } = useParams();
  const bookId = Number(id);
  const { user, isAuthenticated } = useAuth();

  const [editing, setEditing] = useState(false);
  const [mutationError, setMutationError] = useState<string | null>(null);

  const bookQuery = useBook(bookId);
  const reviewsQuery = useReviews(bookId);
  const { create, update, remove } = useReviewMutations(bookId);

  if (bookQuery.isPending) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <Spinner label="Cargando libro…" />
      </div>
    );
  }
  if (bookQuery.isError) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <ErrorBanner message={getApiErrorMessage(bookQuery.error, "No se encontró el libro.")} />
        <Link
          to="/"
          className="mt-4 inline-block text-sm font-medium text-primary-600 hover:underline"
        >
          ← Volver al catálogo
        </Link>
      </div>
    );
  }

  const book = bookQuery.data;
  const reviews = reviewsQuery.data ?? [];
  const myReview = user ? reviews.find((r) => r.userId === user.userId) : undefined;
  const otherReviews = reviews.filter((r) => r.id !== myReview?.id);

  async function handleCreate(rating: number, comment: string) {
    setMutationError(null);
    try {
      await create.mutateAsync({ rating, comment });
    } catch (err) {
      setMutationError(getApiErrorMessage(err, "No se pudo publicar la reseña."));
    }
  }

  async function handleUpdate(rating: number, comment: string) {
    if (!myReview) return;
    setMutationError(null);
    try {
      await update.mutateAsync({ reviewId: myReview.id, rating, comment });
      setEditing(false);
    } catch (err) {
      setMutationError(getApiErrorMessage(err, "No se pudo actualizar la reseña."));
    }
  }

  async function handleDelete() {
    if (!myReview || !confirm("¿Eliminar tu reseña?")) return;
    setMutationError(null);
    try {
      await remove.mutateAsync(myReview.id);
    } catch (err) {
      setMutationError(getApiErrorMessage(err, "No se pudo eliminar la reseña."));
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link
        to="/"
        className="mb-4 inline-block text-sm font-medium text-primary-600 hover:underline"
      >
        ← Volver al catálogo
      </Link>

      {/* Cabecera del libro */}
      <Card className="p-6">
        <Badge>{book.categoryName}</Badge>
        <h1 className="mt-2 font-display text-2xl font-bold text-slate-900">{book.title}</h1>
        <p className="text-slate-600">por {book.author}</p>
        <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
          <StarRating value={book.averageRating} />
          <span>
            {book.reviewCount > 0
              ? `${book.averageRating.toFixed(1)} · ${book.reviewCount} ${book.reviewCount === 1 ? "reseña" : "reseñas"}`
              : "Sin reseñas aún"}
          </span>
        </div>
        {book.summary && <p className="mt-4 leading-relaxed text-slate-700">{book.summary}</p>}
      </Card>

      {/* Reseñas */}
      <section className="mt-8" aria-labelledby="reviews-heading">
        <h2 id="reviews-heading" className="mb-4 font-display text-lg font-semibold text-slate-900">
          Reseñas
        </h2>

        {/* Área para escribir / editar la reseña propia */}
        <Card className="mb-6 p-5">
          {!isAuthenticated ? (
            <p className="text-sm text-slate-600">
              <Link
                to="/login"
                state={{ from: `/books/${bookId}` }}
                className="font-medium text-primary-600 hover:underline"
              >
                Inicia sesión
              </Link>{" "}
              para publicar una reseña.
            </p>
          ) : myReview && !editing ? (
            <div>
              <p className="mb-2 text-sm font-medium text-slate-700">Tu reseña</p>
              <ReviewItem
                review={myReview}
                isOwn
                onEdit={() => {
                  setMutationError(null);
                  setEditing(true);
                }}
                onDelete={handleDelete}
              />
              {mutationError && (
                <div className="mt-3">
                  <ErrorBanner message={mutationError} />
                </div>
              )}
            </div>
          ) : myReview && editing ? (
            <div>
              <p className="mb-2 text-sm font-medium text-slate-700">Editar tu reseña</p>
              <ReviewForm
                initialRating={myReview.rating}
                initialComment={myReview.comment}
                submitLabel="Guardar cambios"
                error={mutationError}
                onCancel={() => {
                  setEditing(false);
                  setMutationError(null);
                }}
                onSubmit={handleUpdate}
              />
            </div>
          ) : (
            <div>
              <p className="mb-2 text-sm font-medium text-slate-700">Escribe tu reseña</p>
              <ReviewForm
                submitLabel="Publicar reseña"
                error={mutationError}
                onSubmit={handleCreate}
              />
            </div>
          )}
        </Card>

        {/* Listado de reseñas de otros usuarios */}
        {reviewsQuery.isPending ? (
          <Spinner label="Cargando reseñas…" />
        ) : otherReviews.length > 0 ? (
          <ReviewList reviews={otherReviews} />
        ) : reviews.length === 0 ? (
          <EmptyState>Todavía no hay reseñas. ¡Sé el primero en opinar!</EmptyState>
        ) : null}
      </section>
    </div>
  );
}
