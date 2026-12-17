import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryNav, CategoryGrid } from "~/components/common/category-grid";
import { categoryLabels } from "~/lib/data/category-labels";
import {
  getCategories,
  type CategoryType,
} from "~/server/actions/user_features/artwork-categories";
import { Loading } from "~/components/ui/loading";

async function Categories({ type }: { type: CategoryType }) {
  const { data } = await getCategories(type, 100);
  if (!data)
    return (
      <p>
        Categories are unavailable.{" "}
        <a className="underline" href={"/categories/" + type}>
          Try again
        </a>
      </p>
    );
  return <CategoryGrid categories={data} searchable />;
}

export default async function CategoryTypePage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const type = (await params).type as CategoryType;
  if (!Object.hasOwn(categoryLabels, type)) notFound();
  return (
    <div className="gallery py-10 md:py-14">
      <h1 className="page-title">{categoryLabels[type]}</h1>
      <CategoryNav active={type} />
      <Suspense fallback={<Loading />}>
        <Categories type={type} />
      </Suspense>
    </div>
  );
}
