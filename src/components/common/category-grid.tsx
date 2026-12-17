"use client";

import { useState } from "react";
import Link from "next/link";
import type {
  Category,
  CategoryType,
} from "~/server/actions/user_features/artwork-categories";
import { Input } from "../ui/input";
import { GalleryImage } from "./artwork-grid";
import { categoryLabels } from "~/lib/data/category-labels";

export function CategoryNav({ active }: { active?: CategoryType }) {
  return (
    <nav
      aria-label="Category types"
      className="mb-9 mt-6 flex flex-wrap gap-x-6 gap-y-2 border-b pb-3 text-sm font-medium md:gap-x-9 md:text-base"
    >
      {Object.entries({ overview: "Overview", ...categoryLabels }).map(
        ([key, title]) => (
          <Link
            key={key}
            href={key === "overview" ? "/categories" : "/categories/" + key}
            aria-current={(active ?? "overview") === key ? "page" : undefined}
            className="py-2 text-muted-foreground hover:underline aria-[current=page]:text-foreground aria-[current=page]:underline"
          >
            {title}
          </Link>
        ),
      )}
    </nav>
  );
}

export function CategoryGrid({
  categories,
  searchable = false,
}: {
  categories: Category[];
  searchable?: boolean;
}) {
  const [query, setQuery] = useState("");
  const matches = categories.filter((category) =>
    category.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      {searchable && (
        <div className="mb-6 flex items-center justify-between gap-6">
          <p
            className="shrink-0 text-sm text-muted-foreground"
            aria-live="polite"
          >
            {matches.length} {matches.length === 1 ? "result" : "results"}
          </p>
          <Input
            type="search"
            aria-label="Filter categories"
            placeholder="Filter categories"
            className="max-w-xs"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      )}
      {!matches.length && <p>No categories found.</p>}
      <div className="gallery-grid">
        {matches.map((category) => (
          <article key={category.id} className="relative">
            <GalleryImage src={category.thumbnail ?? ""} alt="" />
            <h3 className="mt-3 text-lg font-medium first-letter:uppercase">
              <Link
                className="after:absolute after:inset-0 hover:underline"
                href={`/categories/${category.type}/${encodeURIComponent(category.id)}`}
              >
                {category.name}
              </Link>
            </h3>
            <p className="text-sm text-muted-foreground">
              {category.count} {category.count === 1 ? "artwork" : "artworks"}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
