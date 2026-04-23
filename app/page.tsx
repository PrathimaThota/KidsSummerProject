import ActivityFrame from "../components/activity-frame";
import { categories } from "../data/categories";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-10 sm:px-6 lg:px-8">
      <section className="mb-10 rounded-3xl border border-amber-200/70 bg-gradient-to-r from-amber-200/80 via-yellow-100 to-sky-100 p-8 shadow-lg">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-sky-700">
          Summer Activities Portal
        </p>
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
          Explore Your Summer
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-700 sm:text-lg">
          Pick a category to begin your journey through fun, learning, movement,
          and adventure.
        </p>
      </section>

      <section
        aria-label="Activity categories"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
      >
        {categories.map((category) => (
          <ActivityFrame
            key={category.slug}
            href={`/${category.slug}`}
            title={category.title}
            description={category.homeDescription}
            icon={category.icon}
          />
        ))}
      </section>
    </main>
  );
}
