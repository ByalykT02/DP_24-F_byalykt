"use client";

import useSWR from "swr";
import { getRecommendations } from "~/server/actions/user_features/recommendations";
import { ArtworkGrid } from "../common/artwork-grid";

export function ArtworkRecommendations({
  artistId,
  artworkId,
}: {
  artistId: number;
  artworkId: number;
}) {
  const { data } = useSWR(
    ["recommendations", artistId],
    () => getRecommendations({ artistId, limit: 9 }),
    { revalidateOnFocus: false },
  );
  const related = data
    ?.filter((item) => item.contentId !== artworkId)
    .slice(0, 8);
  if (!related?.length) return null;
  return (
    <section className="mt-14 border-t pt-10">
      <h2 className="section-title mb-6">You might also like</h2>
      <ArtworkGrid
        artworks={related.map((item) => ({
          ...item,
          title: item.title || "Untitled",
          artistName: item.artist.artistName,
        }))}
      />
    </section>
  );
}
