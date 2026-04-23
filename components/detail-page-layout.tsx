import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft } from "lucide-react";

type DetailPageLayoutProps = {
  title: string;
  description?: string;
  icon: LucideIcon;
  headerClassName: string;
  iconClassName: string;
  children: ReactNode;
};

export default function DetailPageLayout({
  title,
  description,
  icon: Icon,
  headerClassName,
  iconClassName,
  children,
}: DetailPageLayoutProps) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 rounded-lg bg-white/90 px-4 py-2 text-sm font-medium text-sky-700 shadow transition hover:bg-white hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>

      <header className={`mb-8 rounded-2xl border p-6 ${headerClassName}`}>
        <div className={`mb-2 inline-flex rounded-xl bg-white/70 p-3 ${iconClassName}`}>
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h1>
        {description ? <p className="mt-2 text-slate-700">{description}</p> : null}
      </header>

      {children}
    </main>
  );
}
