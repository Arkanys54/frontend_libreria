import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

/** Envoltorio de las páginas de autenticación (login / registro). */
export function AuthCard({
  title,
  children,
  footer,
}: {
  title: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <Card className="p-6">
        <h1 className="mb-6 font-display text-2xl font-semibold text-slate-900">{title}</h1>
        {children}
      </Card>
      <p className="mt-4 text-center text-sm text-slate-600">{footer}</p>
    </div>
  );
}
