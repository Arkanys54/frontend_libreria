import type { ReactNode } from "react";

/** Etiqueta pequeña, p. ej. para la categoría de un libro. */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex w-fit rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700">
      {children}
    </span>
  );
}
