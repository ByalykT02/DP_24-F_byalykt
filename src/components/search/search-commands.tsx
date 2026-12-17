"use client";

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "~/components/ui/popover";
import { Input } from "~/components/ui/input";
import { Search } from "lucide-react";
import { search } from "~/server/actions/user_features/search";
import type { SearchResults } from "~/server/actions/user_features/search-utils";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";
import { useDebounce } from "~/hooks/use-debounce";

export function SearchPopover() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const term = query.trim();
  const debounced = useDebounce(term, 300);
  const { data, isLoading, error } = useSWR<SearchResults>(
    open && debounced.length >= 2 ? ["search", debounced] : null,
    () => search(debounced),
    { revalidateOnFocus: false },
  );
  function toggle(value: boolean) {
    setOpen(value);
    if (!value) setQuery("");
  }
  const artists = data?.artists.filter((artist) => artist.url);
  return (
    <Popover open={open} onOpenChange={toggle}>
      <PopoverTrigger asChild>
        <button
          className="flex h-10 items-center justify-center gap-2 text-[15px] font-medium hover:underline max-sm:w-10"
          aria-label="Search artworks and artists"
        >
          <Search size={20} strokeWidth={1.8} />
          <span className="hidden sm:inline">Search</span>
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={12}
        collisionPadding={12}
        className="max-h-[75dvh] w-[min(26rem,92vw)] overflow-auto"
      >
        <Input
          type="search"
          aria-label="Search artworks and artists"
          placeholder="Search artworks and artists"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="mt-4 space-y-3 text-sm" aria-live="polite">
          {term.length < 2 ? (
            <p>Enter at least two characters.</p>
          ) : term !== debounced || isLoading ? (
            <p>Searching…</p>
          ) : error ? (
            <p>Search failed. Try again in a moment.</p>
          ) : !artists?.length && !data?.artworks.length ? (
            <p>No matches found. Try a different name or title.</p>
          ) : (
            <>
              {!!artists?.length && (
                <div>
                  <h3 className="mb-1 text-muted-foreground">Artists</h3>
                  {artists.map((artist) => (
                    <Link
                      className="block p-2 hover:bg-muted"
                      key={artist.contentId}
                      href={`/artists/${artist.url}`}
                      onClick={() => toggle(false)}
                    >
                      {artist.artistName}
                    </Link>
                  ))}
                </div>
              )}
              {!!data?.artworks.length && (
                <div>
                  <h3 className="mb-1 text-muted-foreground">Artworks</h3>
                  {data.artworks.map((artwork) => (
                    <Link
                      key={artwork.contentId}
                      href={`/artworks/${artwork.contentId}`}
                      onClick={() => toggle(false)}
                      className="flex items-center gap-3 p-2 hover:bg-muted"
                    >
                      <Image
                        src={artwork.image}
                        alt=""
                        width={48}
                        height={48}
                        className="size-12 object-cover"
                      />
                      <span>
                        {artwork.title}
                        <span className="block text-muted-foreground">
                          {[artwork.artistName, artwork.yearAsString]
                            .filter(Boolean)
                            .join(", ")}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
