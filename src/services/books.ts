import { api } from "@/services/api";
import type { BookDetail, BookListItem, BookQuery, Category, PagedResult } from "@/types";

export async function getBooks(query: BookQuery): Promise<PagedResult<BookListItem>> {
  const { data } = await api.get<PagedResult<BookListItem>>("/api/books", {
    params: {
      search: query.search || undefined,
      categoryId: query.categoryId || undefined,
      page: query.page,
      pageSize: query.pageSize,
    },
  });
  return data;
}

export async function getBook(id: number): Promise<BookDetail> {
  const { data } = await api.get<BookDetail>(`/api/books/${id}`);
  return data;
}

export async function getCategories(): Promise<Category[]> {
  const { data } = await api.get<Category[]>("/api/categories");
  return data;
}
