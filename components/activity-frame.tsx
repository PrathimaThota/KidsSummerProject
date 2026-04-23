import Link from "next/link";
import { LucideIcon } from "lucide-react";

type ActivityFrameProps = {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export default function ActivityFrame({
  href,
  title,
  description,
  icon: Icon,
}: ActivityFrameProps) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-sky-200/60 bg-white/80 p-6 shadow-md backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
    >
      <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-sky-100 to-emerald-100 p-3 text-sky-700 transition-colors group-hover:from-sky-200 group-hover:to-emerald-200">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="mb-2 text-xl font-semibold text-slate-900">{title}</h2>
      <p className="text-sm leading-relaxed text-slate-600">{description}</p>
    </Link>
  );
}
