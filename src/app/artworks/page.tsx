"use client";

import { GalleryBrowser } from "~/components/common/gallery-browser";
import { ArtworkGrid } from "~/components/common/artwork-grid";
import { fetchArtworksFromDB } from "~/server/actions/data_fetching/fetch-artworks";

async function load(page: number) {
  const { artworks, hasMore } = await fetchArtworksFromDB(page, 16);
  return { items: artworks, hasMore };
}

export default function ArtworksPage() {
  return (
    <GalleryBrowser title="Artworks" load={load}>
      {(artworks) => <ArtworkGrid artworks={artworks} />}
    </GalleryBrowser>
  );
}
