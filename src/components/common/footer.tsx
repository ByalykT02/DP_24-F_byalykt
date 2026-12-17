import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="gallery flex flex-wrap items-center justify-between gap-6 py-10 text-sm">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          GalleryGlobe
        </Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-6">
          <Link className="hover:underline" href="/artworks">
            Artworks
          </Link>
          <Link className="hover:underline" href="/artists">
            Artists
          </Link>
          <Link className="hover:underline" href="/categories">
            Categories
          </Link>
          <Link className="hover:underline" href="/explore/collections">
            Collections
          </Link>
          <Link className="hover:underline" href="/about">
            About
          </Link>
        </nav>
        <p className="text-muted-foreground">
          Artworks via{" "}
          <a href="https://www.wikiart.org/" className="underline">
            WikiArt
          </a>
        </p>
      </div>
    </footer>
  );
}
