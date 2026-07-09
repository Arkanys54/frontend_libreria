import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createReview, deleteReview, getReviews, updateReview } from "@/services/reviews";

export function useReviews(bookId: number) {
  return useQuery({
    queryKey: ["reviews", bookId],
    queryFn: () => getReviews(bookId),
    enabled: !Number.isNaN(bookId),
  });
}

/**
 * Mutaciones de reseñas para un libro. Al completarse, invalida las consultas
 * afectadas (reseñas del libro, detalle del libro y listado) para refrescar la UI.
 */
export function useReviewMutations(bookId: number) {
  const queryClient = useQueryClient();

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["reviews", bookId] });
    queryClient.invalidateQueries({ queryKey: ["book", bookId] });
    queryClient.invalidateQueries({ queryKey: ["books"] });
  }

  const create = useMutation({
    mutationFn: ({ rating, comment }: { rating: number; comment: string }) =>
      createReview(bookId, rating, comment),
    onSuccess: invalidate,
  });

  const update = useMutation({
    mutationFn: ({
      reviewId,
      rating,
      comment,
    }: {
      reviewId: number;
      rating: number;
      comment: string;
    }) => updateReview(reviewId, rating, comment),
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: (reviewId: number) => deleteReview(reviewId),
    onSuccess: invalidate,
  });

  return { create, update, remove };
}
