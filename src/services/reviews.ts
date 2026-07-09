import { api } from "@/services/api";
import type { Review } from "@/types";

export async function getReviews(bookId: number): Promise<Review[]> {
  const { data } = await api.get<Review[]>(`/api/books/${bookId}/reviews`);
  return data;
}

export async function createReview(
  bookId: number,
  rating: number,
  comment: string,
): Promise<Review> {
  const { data } = await api.post<Review>(`/api/books/${bookId}/reviews`, { rating, comment });
  return data;
}

export async function updateReview(
  reviewId: number,
  rating: number,
  comment: string,
): Promise<Review> {
  const { data } = await api.put<Review>(`/api/reviews/${reviewId}`, { rating, comment });
  return data;
}

export async function deleteReview(reviewId: number): Promise<void> {
  await api.delete(`/api/reviews/${reviewId}`);
}
