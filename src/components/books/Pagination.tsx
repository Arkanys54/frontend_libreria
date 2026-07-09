import { Button } from "@/components/ui/Button";

interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  onChange: (page: number) => void;
  isFetching?: boolean;
}

export function Pagination({
  page,
  totalPages,
  totalItems,
  onChange,
  isFetching,
}: PaginationProps) {
  if (totalItems === 0) return null;

  return (
    <div className="mt-6 flex items-center justify-between gap-4 text-sm">
      <span className="text-slate-500">
        {totalItems} {totalItems === 1 ? "libro" : "libros"}
        {isFetching && " · actualizando…"}
      </span>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => onChange(page - 1)} disabled={page <= 1}>
          Anterior
        </Button>
        <span className="text-slate-600" aria-live="polite">
          Página {page} de {Math.max(totalPages, 1)}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onChange(page + 1)}
          disabled={page >= totalPages}
        >
          Siguiente
        </Button>
      </div>
    </div>
  );
}
