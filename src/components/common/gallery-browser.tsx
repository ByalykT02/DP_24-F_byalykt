"use client";

import { useEffect, useRef } from "react";
import useSWRInfinite from "swr/infinite";
import { RefreshCcw } from "lucide-react";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";

type Page<T> = { items: T[]; hasMore: boolean };

type Props<T> = {
  title: string;
  load: (page: number) => Promise<Page<T>>;
  children: (items: T[]) => React.ReactNode;
};

export function GalleryBrowser<T>({ title, load, children }: Props<T>) {
  const { data, size, setSize, isValidating, mutate, error } = useSWRInfinite<
    Page<T>
  >(
    (index, previous) =>
      previous && !previous.hasMore ? null : [title, index + 1],
    ([, page]: [string, number]) => load(page),
    { revalidateFirstPage: false, revalidateOnFocus: false },
  );
  const target = useRef<HTMLButtonElement>(null);
  const items = data?.flatMap((page) => page.items);
  const hasMore = data?.at(-1)?.hasMore;

  useEffect(() => {
    if (!target.current || isValidating || error || !hasMore) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void setSize(size + 1);
      },
      { rootMargin: "150px" },
    );
    observer.observe(target.current);
    return () => observer.disconnect();
  }, [hasMore, size, setSize, isValidating, error]);

  return (
    <div className="gallery py-10 md:py-14">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="page-title">{title}</h1>
        <Button
          onClick={async () => {
            await setSize(1);
            await mutate();
          }}
          variant="outline"
          disabled={isValidating}
        >
          <RefreshCcw />
          Refresh
        </Button>
      </div>
      {items?.length ? (
        children(items)
      ) : !data && !error ? (
        <div
          className="gallery-grid"
          aria-label="Loading gallery"
          role="status"
        >
          {Array.from({ length: 8 }, (_, i) => (
            <Skeleton key={i} className="aspect-[5/4] rounded-none" />
          ))}
        </div>
      ) : (
        !error && <p>No {title.toLowerCase()} available.</p>
      )}
      <div
        className="mt-10 flex items-center justify-center gap-4 text-sm text-muted-foreground"
        aria-live="polite"
      >
        {error ? (
          <>
            Couldn’t load {title.toLowerCase()}.
            <Button variant="outline" onClick={() => void mutate()}>
              Try again
            </Button>
          </>
        ) : hasMore ? (
          <Button
            ref={target}
            variant="outline"
            disabled={isValidating}
            onClick={() => void setSize(size + 1)}
          >
            {isValidating ? "Loading…" : "Load more"}
          </Button>
        ) : (
          !!items?.length && <span>End of gallery</span>
        )}
      </div>
    </div>
  );
}
