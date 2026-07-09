/** Formatea una fecha ISO a un formato corto legible en español. */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
