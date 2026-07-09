import { useState, type FormEvent } from "react";
import { StarRating } from "@/components/ui/StarRating";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Field";

interface ReviewFormProps {
  initialRating?: number;
  initialComment?: string;
  submitLabel: string;
  onSubmit: (rating: number, comment: string) => Promise<void>;
  onCancel?: () => void;
  error?: string | null;
}

export function ReviewForm({
  initialRating = 0,
  initialComment = "",
  submitLabel,
  onSubmit,
  onCancel,
  error,
}: ReviewFormProps) {
  const [rating, setRating] = useState(initialRating);
  const [comment, setComment] = useState(initialComment);
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (rating < 1 || rating > 5) {
      setLocalError("Selecciona una calificación de 1 a 5 estrellas.");
      return;
    }
    if (comment.trim().length === 0) {
      setLocalError("Escribe un comentario.");
      return;
    }
    setLocalError(null);
    setSubmitting(true);
    try {
      await onSubmit(rating, comment.trim());
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {(localError || error) && <ErrorBanner message={localError ?? error!} />}
      <div>
        <span className="mb-1 block text-sm font-medium text-slate-700">Tu calificación</span>
        <StarRating value={rating} onChange={setRating} size="lg" label="Tu calificación" />
      </div>
      <div>
        <label htmlFor="comment" className="mb-1 block text-sm font-medium text-slate-700">
          Tu comentario
        </label>
        <Textarea
          id="comment"
          rows={3}
          maxLength={2000}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="¿Qué te pareció este libro?"
        />
      </div>
      <div className="flex items-center gap-2">
        <Button type="submit" disabled={submitting}>
          {submitting ? "Guardando…" : submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
}
