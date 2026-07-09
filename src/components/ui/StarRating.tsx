interface StarRatingProps {
  value: number;
  /** Si se provee, el control es interactivo (para elegir calificación). */
  onChange?: (value: number) => void;
  size?: "sm" | "md" | "lg";
  /** Etiqueta accesible del grupo. */
  label?: string;
}

const sizeClasses = { sm: "text-base", md: "text-xl", lg: "text-2xl" } as const;

export function StarRating({
  value,
  onChange,
  size = "md",
  label = "Calificación",
}: StarRatingProps) {
  const interactive = typeof onChange === "function";
  const stars = [1, 2, 3, 4, 5];

  if (!interactive) {
    return (
      <span
        className={`inline-flex items-center gap-0.5 ${sizeClasses[size]}`}
        aria-label={`${label}: ${value} de 5`}
      >
        {stars.map((star) => (
          <span
            key={star}
            aria-hidden="true"
            className={star <= Math.round(value) ? "text-amber-400" : "text-slate-300"}
          >
            ★
          </span>
        ))}
      </span>
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`inline-flex items-center gap-0.5 ${sizeClasses[size]}`}
    >
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={star === value}
          aria-label={`${star} ${star === 1 ? "estrella" : "estrellas"}`}
          onClick={() => onChange(star)}
          className={`cursor-pointer rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
            star <= value ? "text-amber-400" : "text-slate-300 hover:text-amber-300"
          }`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
