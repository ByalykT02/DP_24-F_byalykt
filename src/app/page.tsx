"use client";

import { ArrowRight, Shuffle } from "lucide-react";
import Link from "next/link";
import useSWR from "swr";
import Hero from "~/components/home/hero";
import { ArtworkGrid } from "~/components/common/artwork-grid";
import selection from "~/lib/data/selection.json";
import { fetchArtworks } from "~/server/actions/data_fetching/fetch-artworks-home";

export default function Home() {
  const { data, mutate, isValidating } = useSWR(
    "artist-spotlight",
    fetchArtworks,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    },
  );

  return (
    <div className="gallery">
      <Hero />
      <section className="py-8 md:py-10">
        <div className="mb-5 flex items-center justify-between gap-4 md:mb-6">
          <h2 className="section-title">Explore artworks</h2>
          <Link className="text-link shrink-0" href="/artworks">
            View all <ArrowRight size={18} />
          </Link>
        </div>
        <ArtworkGrid artworks={selection.picks} />
      </section>
      <section className="border-t py-10 md:py-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="section-title">
            {data?.[0]?.artistName ?? "Artist spotlight"}
          </h2>
          <button
            className="text-link py-2 disabled:text-muted-foreground"
            disabled={isValidating}
            onClick={() => void mutate()}
          >
            <Shuffle size={17} />
            Another artist
          </button>
        </div>
        {data?.length ? (
          <ArtworkGrid artworks={data} />
        ) : (
          <p role="status">
            {isValidating
              ? "Loading artworks…"
              : "No artworks available. Try another artist."}
          </p>
        )}
      </section>
    </div>
  );
}
