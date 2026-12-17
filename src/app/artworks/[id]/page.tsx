"use client";

import { use, useEffect, useRef, useState } from "react";
import useSWR from "swr";
import { Button } from "~/components/ui/button";
import { Loading } from "~/components/ui/loading";
import { addToHistory } from "~/server/actions/user_features/history";
import { Share2, ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { fetchArtwork } from "~/server/actions/data_fetching/fetch-artwork";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { checkIsFavorite } from "~/server/actions/user_features/favorites";
import { FavoriteButton } from "~/components/common/favorite-button";
import { AddToCollectionButton } from "~/components/collections/add-to-collection-button";
import { ArtworkRecommendations } from "~/components/recommendations/artwork-recommendations";
import ShareDialog from "~/components/common/share-dialog";
import { ArtViewer } from "~/components/common/art-viewer";
import selection from "~/lib/data/selection.json";
import { processArtworkData } from "~/lib/data/artwork-utils";

const highlights = [...selection.featured, ...selection.picks];

export default function ArtworkPage({ params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = use(routeParams);
  const id = Number(params.id);
  const { data: session } = useSession();
  const userId = session?.user?.id;
  const router = useRouter();
  const [sharing, setSharing] = useState(false);
  const historyKey = useRef("");
  const { data: response, isLoading } = useSWR(
    ["artwork", id],
    () => fetchArtwork(id),
    { revalidateOnFocus: false },
  );
  const { data: isFavorite, mutate } = useSWR(
    userId ? ["favorite", userId, id] : null,
    async () => userId && (await checkIsFavorite(userId, id)).data?.isFavorite,
  );

  useEffect(() => {
    const key = `${userId}/${id}`;
    if (
      userId &&
      response?.success &&
      response.data &&
      historyKey.current !== key
    ) {
      historyKey.current = key;
      void addToHistory(userId, response.data).catch((error) =>
        console.error("Could not save history", error),
      );
    }
  }, [userId, id, response]);

  // Keep the catalogue record available even if the remote request fails.
  const local = highlights.find((item) => item.contentId === id);
  const bundled = local
    ? processArtworkData({
        ...local,
        width: String(local.width),
        height: String(local.height),
      })
    : null;

  const artwork = response?.success && response.data ? response.data : bundled;
  if (!artwork) {
    if (isLoading) return <Loading />;
    return (
      <div className="gallery space-y-5 py-20">
        <h1 className="section-title">Artwork unavailable</h1>
        <Link href="/artworks" className="text-link">
          Browse artworks <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  const image = local?.image ?? artwork.image;
  const title = local?.title ?? artwork.title;
  const artist = local?.artistName ?? artwork.artistName;
  const artistUrl = local?.artistUrl ?? artwork.artistUrl;
  const facts = {
    Style: artwork.style,
    Genre: artwork.genre,
    Technique: artwork.technique || bundled?.technique,
    Material: artwork.material,
    Period: artwork.period,
    Series: artwork.serie,
    Location: bundled?.location || artwork.location,
    Collection: artwork.galleryName,
    Tags: artwork.tags,
  };

  return (
    <div className="gallery pb-16">
      <div className="flex items-center justify-between py-6">
        <button onClick={() => router.back()} className="text-link py-2">
          <ArrowLeft size={17} /> Back
        </button>
        <Button variant="outline" onClick={() => setSharing(true)}>
          <Share2 /> Share
        </Button>
      </div>
      {sharing && (
        <ShareDialog
          isOpen
          onOpenChange={setSharing}
          type="artwork"
          name={title}
          id={id}
        />
      )}
      <div className="grid items-start gap-8 lg:grid-cols-[56%_1fr] lg:gap-[5%]">
        <ArtViewer
          image={artwork.image}
          title={title}
          className="relative w-full cursor-zoom-in"
        >
          <Image
            src={image}
            alt={title}
            width={Number(artwork.width) || 900}
            height={Number(artwork.height) || 900}
            priority
            quality={90}
            className="max-h-[78vh] w-full object-contain"
            sizes="(min-width:1024px) 50vw, 90vw"
          />
          <span className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-background">
            <Maximize2 size={18} />
          </span>
        </ArtViewer>
        <div className="min-w-0">
          <h1 className="display break-words text-4xl xl:text-6xl">{title}</h1>
          <p className="mt-3 text-lg">
            {artistUrl ? (
              <Link className="underline" href={`/artists/${artistUrl}`}>
                {artist}
              </Link>
            ) : (
              artist
            )}
            {artwork.yearAsString && (
              <span className="ml-4 border-l border-input pl-4 text-muted-foreground">
                {artwork.yearAsString}
              </span>
            )}
          </p>
          <div className="my-7 flex flex-wrap gap-2">
            <FavoriteButton
              artworkId={id}
              isFavorite={!!isFavorite}
              onToggle={(value) => void mutate(value, false)}
            />
            <AddToCollectionButton artworkId={id} />
          </div>
          {artwork.description && (
            <p className="mb-7 whitespace-pre-line leading-relaxed">
              {artwork.description}
            </p>
          )}
          <dl className="divide-y border-y text-sm">
            {Object.entries(facts).map(
              ([label, value]) =>
                value && (
                  <div
                    key={label}
                    className="grid grid-cols-[30%_1fr] gap-3 py-3"
                  >
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="break-words">{value}</dd>
                  </div>
                ),
            )}
          </dl>
        </div>
      </div>
      <ArtworkRecommendations
        artistId={artwork.artistContentId}
        artworkId={id}
      />
    </div>
  );
}
