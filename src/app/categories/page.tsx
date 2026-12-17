import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryNav, CategoryGrid } from "~/components/common/category-grid";
import { getCategoryStats } from "~/server/actions/user_features/artwork-categories";
import { Loading } from "~/components/ui/loading";

function Timeline({ data }: { data: { year: number; count: number }[] }) {
  const decades: Record<number, number> = {};
  for (const { year, count } of data) {
    if (year < 1000) continue;
    const decade = Math.floor(year / 10) * 10;
    decades[decade] = (decades[decade] ?? 0) + Number(count);
  }
  const max = Math.max(...Object.values(decades), 1);
  if (!Object.keys(decades).length) return null;
  return (
    <section>
      <h2 className="section-title mb-6">Artworks by decade</h2>
      <div
        className="flex gap-4 overflow-x-auto pb-4"
        tabIndex={0}
        role="region"
        aria-label="Artwork counts by decade"
      >
        {Object.entries(decades).map(([decade, count]) => (
          <div
            className="flex h-56 min-w-12 flex-1 flex-col items-center justify-end gap-2 text-sm tabular-nums"
            key={decade}
          >
            <span className="text-muted-foreground">{count}</span>
            <div
              className="min-h-px w-full bg-primary"
              style={{ height: (count / max) * 75 + "%" }}
            />
            <span>{decade}s</span>
          </div>
        ))}
      </div>
    </section>
  );
}

async function Overview() {
  const { data } = await getCategoryStats();
  if (!data)
    return (
      <p>
        Categories are unavailable.{" "}
        <a className="underline" href="/categories">
          Try again
        </a>
      </p>
    );
  const groups = [
    { title: "Popular genres", type: "genre", items: data.topGenres },
    { title: "Popular styles", type: "style", items: data.topStyles },
    { title: "Art periods", type: "period", items: data.topPeriods },
    { title: "Common tags", type: "tag", items: data.topTags },
  ];
  return (
    <div className="space-y-14">
      {groups
        .filter((group) => group.items.length)
        .map(({ title, type, items }) => (
          <section key={type}>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="section-title">{title}</h2>
              <Link href={"/categories/" + type} className="text-link">
                View all <ArrowRight size={18} />
              </Link>
            </div>
            <CategoryGrid categories={items.slice(0, 8)} />
          </section>
        ))}
      <Timeline data={data.yearDistribution} />
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <div className="gallery py-10 md:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="page-title">Categories</h1>
        <Link href="/artworks" className="text-link">
          All artworks <ArrowRight size={18} />
        </Link>
      </div>
      <CategoryNav />
      <Suspense fallback={<Loading />}>
        <Overview />
      </Suspense>
    </div>
  );
}
