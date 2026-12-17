"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GalleryBrowser } from "~/components/common/gallery-browser";
import { GalleryImage } from "~/components/common/artwork-grid";
import { fetchPopularArtists } from "~/server/actions/data_fetching/fetch-artists";

async function load(page: number) {
  const { artists, hasMore } = await fetchPopularArtists(page, 16);
  return { items: artists, hasMore };
}

export default function ArtistsPage() {
  return (
    <GalleryBrowser title="Artists" load={load}>
      {(artists) => (
        <div className="gallery-grid">
          {artists.map((artist) => (
            <article key={artist.contentId} className="relative">
              <GalleryImage src={artist.image} alt="" square />
              <h2 className="mt-3 text-lg font-medium">
                <Link
                  className="after:absolute after:inset-0 hover:underline"
                  href={`/artists/${artist.url}`}
                >
                  {artist.artistName}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {[artist.birthDayAsString, artist.deathDayAsString]
                  .filter(Boolean)
                  .join(" – ")}
              </p>
              {artist.wikipediaUrl && (
                <a
                  className="text-link relative mt-2"
                  href={artist.wikipediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Wikipedia <ArrowUpRight size={14} />
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </GalleryBrowser>
  );
}
