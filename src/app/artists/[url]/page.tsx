"use client";

import { use, useState } from "react";
import useSWR from "swr";
import { ArrowLeft, ArrowUpRight, Share2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArtworkGrid } from "~/components/common/artwork-grid";
import ShareDialog from "~/components/common/share-dialog";
import { Button } from "~/components/ui/button";
import { Loading } from "~/components/ui/loading";
import { fetchArtistDetails } from "~/server/actions/data_fetching/fetch-artist";

function Biography({ text }: { text: string }) {
  const parts = text
    .replace(/\[\/?i\]/g, "")
    .split(/(\[url href=[^\]]+\].*?\[\/url\])/g);
  return (
    <p className="max-w-prose whitespace-pre-line leading-relaxed">
      {parts.map((part, index) => {
        const link = part.match(
          /^\[url href=["']?(https?:\/\/[^\]"']+)["']?\](.*?)\[\/url\]$/,
        );
        return link ? (
          <a
            key={index}
            href={link[1]}
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {link[2]}
          </a>
        ) : (
          part
        );
      })}
    </p>
  );
}

export default function ArtistPage({ params: routeParams }: { params: Promise<{ url: string }> }) {
  const params = use(routeParams);
  const router = useRouter();
  const [sharing, setSharing] = useState(false);
  const { data, isLoading, mutate } = useSWR(
    ["artist", params.url],
    () => fetchArtistDetails(params.url),
    { revalidateOnFocus: false },
  );
  if (isLoading) return <Loading />;
  if (
    !data ||
    (data.artist.url && data.artist.url !== params.url.toLowerCase())
  ) {
    return (
      <div className="gallery space-y-5 py-20">
        <h1 className="section-title">Artist unavailable</h1>
        <Button onClick={() => void mutate()}>Try again</Button>
      </div>
    );
  }
  const { artist, artworks } = data;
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
          type="artist"
          name={artist.artistName}
          id={params.url}
        />
      )}
      <div className="grid items-start gap-8 md:grid-cols-[32%_1fr] md:gap-[6%]">
        <div className="space-y-4">
          {artist.image && (
            <Image
              src={artist.image}
              alt={artist.artistName}
              width={600}
              height={700}
              sizes="(min-width:768px) 30vw, 90vw"
              className="max-h-[55vh] w-full object-contain object-left"
              priority
            />
          )}
          <div className="space-y-1 text-sm">
            <p>
              {[artist.birthDayAsString, artist.deathDayAsString]
                .filter(Boolean)
                .join(" – ")}
            </p>
            {artist.gender && <p className="capitalize">{artist.gender}</p>}
          </div>
          {artist.wikipediaUrl && (
            <a
              className="text-link"
              href={artist.wikipediaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Wikipedia <ArrowUpRight size={16} />
            </a>
          )}
        </div>
        <div className="min-w-0 space-y-6 break-words">
          <h1 className="page-title">{artist.artistName}</h1>
          {artist.originalArtistName &&
            artist.originalArtistName !== artist.artistName && (
              <p className="text-xl text-muted-foreground">
                {artist.originalArtistName}
              </p>
            )}
          {artist.biography && <Biography text={artist.biography} />}
          {artist.periodsOfWork && (
            <div>
              <h2 className="mb-2 font-semibold">Periods of work</h2>
              <p className="whitespace-pre-line">{artist.periodsOfWork}</p>
            </div>
          )}
          {artist.series && (
            <div>
              <h2 className="mb-2 font-semibold">Series</h2>
              <p className="whitespace-pre-line">{artist.series}</p>
            </div>
          )}
        </div>
      </div>
      {artworks.length > 0 && (
        <section className="mt-12 border-t pt-10">
          <h2 className="section-title mb-6">Artworks</h2>
          <ArtworkGrid artworks={artworks} />
        </section>
      )}
    </div>
  );
}
