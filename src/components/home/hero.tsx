"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { Button } from "../ui/button";
import selection from "~/lib/data/selection.json";
import { ArtViewer } from "../common/art-viewer";

const { featured } = selection;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const artwork = featured[index]!;
  const href = `/artworks/${artwork.contentId}`;
  function move(direction: number) {
    setIndex((i) => (i + direction + featured.length) % featured.length);
  }

  return (
    <section
      aria-label="Featured artworks"
      aria-roledescription="carousel"
      className="grid items-center gap-y-7 border-b py-6 md:grid-cols-[42%_58%] md:py-[min(2.9vw,46px)]"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <div className="relative aspect-[1.5] bg-muted md:col-start-2 md:row-start-1">
        <Link href={href} className="block size-full">
          <Image
            key={artwork.contentId}
            src={artwork.image}
            alt={artwork.title}
            fill
            priority
            unoptimized
            className="object-cover"
          />
        </Link>
        <ArtViewer
          image={artwork.image}
          title={artwork.title}
          className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-background hover:bg-white"
        >
          <Maximize2 size={18} />
        </ArtViewer>
      </div>
      <div className="flex h-full flex-col md:col-start-1 md:row-start-1 md:pr-[8%]">
        <div
          className="mt-auto pt-1 lg:pt-8"
          aria-live="polite"
          aria-atomic="true"
        >
          <h1 className="display text-[clamp(2.4rem,10vw,4rem)] md:text-[min(4.95vw,4.9rem)]">
            {artwork.title}
          </h1>
          <p className="mt-3 text-base md:text-lg lg:mt-5 lg:text-xl">
            <Link
              href={`/artists/${artwork.artistUrl}`}
              className="hover:underline"
            >
              {artwork.artistName}
            </Link>
            <span className="ml-4 border-l border-input pl-4 text-muted-foreground">
              {artwork.yearAsString}
            </span>
          </p>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 md:mt-0 md:contents">
          <Button
            asChild
            size="lg"
            className="h-11 w-fit gap-4 px-5 md:mt-6 lg:mt-8 lg:h-12 lg:px-6 lg:text-[15px]"
          >
            <Link href={href}>
              View artwork <ArrowUpRight />
            </Link>
          </Button>
          <div className="flex items-center gap-2 md:mt-auto md:pt-6">
            <button
              type="button"
              aria-label="Previous artwork"
              onClick={() => move(-1)}
              className="grid size-10 place-items-center rounded-full border border-input hover:border-primary lg:size-11"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next artwork"
              onClick={() => move(1)}
              className="grid size-10 place-items-center rounded-full border border-input hover:border-primary lg:size-11"
            >
              <ArrowRight size={20} />
            </button>
            <span className="ml-4 hidden items-center gap-3 text-sm tabular-nums md:flex">
              {String(index + 1).padStart(2, "0")}
              <span className="h-px w-20 bg-border">
                <span
                  className="block h-full bg-primary transition-[width]"
                  style={{ width: ((index + 1) / featured.length) * 100 + "%" }}
                />
              </span>
              <span className="text-muted-foreground">
                {String(featured.length).padStart(2, "0")}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
