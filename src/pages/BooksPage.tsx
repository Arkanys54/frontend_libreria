import { useEffect, useState } from "react";
import { useBooks, useCategories } from "@/hooks/useBooks";
import { getApiErrorMessage } from "@/services/api";
import { BookCard } from "@/components/books/BookCard";
import { Pagination } from "@/components/books/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { Spinner } from "@/components/ui/Spinner";
import { Input, Select } from "@/components/ui/Field";

const PAGE_SIZE = 8;

export function BooksPage() {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState<number | undefined>(undefined);
  const [page, setPage] = useState(1);

  // Debounce del texto de búsqueda para no llamar a la API en cada tecla.
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const categoriesQuery = useCategories();
  const booksQuery = useBooks({ search, categoryId, page, pageSize: PAGE_SIZE });
  const result = booksQuery.data;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold text-slate-900">Catálogo de libros</h1>
        <p className="text-slate-600">Explora, busca y reseña tus libros favoritos.</p>
      </div>

      {/* Controles de búsqueda y filtro */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="search" className="sr-only">
            Buscar por título o autor
          </label>
          <Input
            id="search"
            type="search"
            placeholder="Buscar por título o autor…"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>
        <div className="sm:w-56">
          <label htmlFor="category" className="sr-only">
            Filtrar por categoría
          </label>
          <Select
            id="category"
            value={categoryId ?? ""}
            onChange={(e) => {
              setCategoryId(e.target.value ? Number(e.target.value) : undefined);
              setPage(1);
            }}
          >
            <option value="">Todas las categorías</option>
            {categoriesQuery.data?.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Resultados */}
      {booksQuery.isPending ? (
        <Spinner label="Cargando libros…" />
      ) : booksQuery.isError ? (
        <ErrorBanner
          message={getApiErrorMessage(booksQuery.error, "No se pudieron cargar los libros.")}
        />
      ) : result && result.items.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {result.items.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <Pagination
            page={result.page}
            totalPages={result.totalPages}
            totalItems={result.totalItems}
            onChange={setPage}
            isFetching={booksQuery.isFetching}
          />
        </>
      ) : (
        <EmptyState>No se encontraron libros con esos criterios.</EmptyState>
      )}
    </div>
  );
}
