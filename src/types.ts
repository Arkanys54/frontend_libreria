// Tipos que reflejan los DTOs expuestos por la API BookReviews.

export interface AuthResponse {
  userId: string;
  displayName: string;
  email: string;
  token: string;
  expiresAtUtc: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface BookListItem {
  id: number;
  title: string;
  author: string;
  categoryName: string;
  averageRating: number;
  reviewCount: number;
}

export interface BookDetail extends BookListItem {
  summary: string;
  categoryId: number;
}

export interface Review {
  id: number;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string | null;
  bookId: number;
  userId: string;
  userDisplayName: string;
}

export interface PagedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface BookQuery {
  search?: string;
  categoryId?: number;
  page: number;
  pageSize: number;
}
