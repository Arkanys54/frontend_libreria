import type { HTMLAttributes } from "react";

/** Contenedor de tarjeta con estilo consistente en toda la app. */
export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white shadow-sm ${className}`}
      {...props}
    />
  );
}
