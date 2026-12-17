import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import selection from "~/lib/data/selection.json";

export default function AboutPage() {
  const work = selection.featured[1]!;
  return (
    <div className="gallery grid items-center gap-10 py-12 md:grid-cols-2 md:py-20 lg:gap-20">
      <div>
        <h1 className="page-title mb-6">About GalleryGlobe</h1>
        <div className="max-w-prose space-y-4 leading-relaxed md:text-lg">
          <p>
            GalleryGlobe is a place to explore fine art. Start with a painting,
            find more works by its artist, or follow a style across different
            periods.
          </p>
          <p>
            Sign in to save favorites, revisit your viewing history and arrange
            artworks into private or public collections.
          </p>
          <p>
            Artwork images, catalogue records and artist biographies come from{" "}
            <a className="underline" href="https://www.wikiart.org/">
              WikiArt
            </a>
            .
          </p>
        </div>
        <Link href="/artworks" className="text-link mt-8">
          Browse artworks <ArrowRight size={18} />
        </Link>
      </div>
      <Link href={`/artworks/${work.contentId}`} className="hover:underline">
        <Image
          src={work.image}
          width={work.width}
          height={work.height}
          alt={work.title}
          className="w-full"
          priority
        />
        <p className="mt-3 text-sm">
          {work.title}, {work.artistName}, {work.yearAsString}
        </p>
      </Link>
    </div>
  );
}
