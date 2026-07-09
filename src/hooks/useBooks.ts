import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getBook, getBooks, getCategories } from "@/services/books";
import type { BookQuery } from "@/types";

export function useBooks(query: BookQuery) {
  return useQuery({
    queryKey: ["books", query],
    queryFn: () => getBooks(query),
    placeholderData: keepPreviousData,
  });
}

export function useBook(id: number) {
  return useQuery({
    queryKey: ["book", id],
    queryFn: () => getBook(id),
    enabled: !Number.isNaN(id),
  });
}

export function useCategories() {
  return useQuery({ queryKey: ["categories"], queryFn: getCategories });
}
