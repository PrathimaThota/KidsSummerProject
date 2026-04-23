import type { ReactNode } from "react";

type DetailGridProps = {
  label: string;
  children: ReactNode;
};

type DetailListProps = {
  label?: string;
  children: ReactNode;
};

type DetailCardProps = {
  toneClassName: string;
  children: ReactNode;
};

export function DetailGrid({ label, children }: DetailGridProps) {
  return (
    <section aria-label={label} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {children}
    </section>
  );
}

export function DetailList({ label, children }: DetailListProps) {
  return (
    <section aria-label={label} className="space-y-3">
      {children}
    </section>
  );
}

export function DetailCard({ toneClassName, children }: DetailCardProps) {
  return (
    <article className={`rounded-xl border bg-white/85 p-5 shadow-sm ${toneClassName}`}>
      {children}
    </article>
  );
}
