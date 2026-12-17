"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { cleanWikiArtImageUrl } from "~/lib/data/artwork-utils";
import type { Artwork } from "~/lib/types/artwork";

type Tile = Pick<Artwork, "title" | "image" | "artistName" | "contentId"> & {
  yearAsString?: string | null;
};

export function GalleryImage({
  src,
  alt,
  square = false,
}: {
  src: string;
  alt: string;
  square?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`relative overflow-hidden bg-muted ${square ? "aspect-square" : "aspect-[5/4]"}`}
    >
      {failed || !src ? (
        <div className="absolute inset-0 grid place-content-center gap-2 text-center text-sm text-muted-foreground">
          Image unavailable
          {src && (
            <button
              className="text-link relative z-10 justify-center p-2"
              onClick={() => setFailed(false)}
            >
              <RefreshCw size={14} />
              Retry
            </button>
          )}
        </div>
      ) : (
        <Image
          src={cleanWikiArtImageUrl(src)}
          alt={alt}
          fill
          sizes="(min-width: 1536px) 340px, (min-width: 1024px) 22vw, (min-width: 768px) 30vw, 45vw"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export function ArtworkGrid({ artworks }: { artworks: Tile[] }) {
  return (
    <div className="gallery-grid">
      {artworks.map((artwork) => (
        <article
          className="relative min-w-0"
          key={`${artwork.contentId}-${artwork.image}`}
        >
          <GalleryImage src={artwork.image} alt="" key={artwork.image} />
          <h3 className="mt-3 break-words text-base font-medium leading-snug md:text-lg">
            <Link
              href={`/artworks/${artwork.contentId}`}
              className="after:absolute after:inset-0 hover:underline"
            >
              {artwork.title}
            </Link>
          </h3>
          <p className="mt-1 break-words text-sm text-muted-foreground">
            {[artwork.artistName, artwork.yearAsString]
              .filter(Boolean)
              .join(", ")}
          </p>
        </article>
      ))}
    </div>
  );
}
