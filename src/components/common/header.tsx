"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "../ui/button";
import { UserMenu } from "./user-menu";
import { useSession } from "next-auth/react";
import { SearchPopover } from "../search/search-commands";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

const navigation = ["Artworks", "Artists", "Categories", "About"];

export default function Header() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const sections =
    session?.user?.role === "ADMIN" ? [...navigation, "Admin"] : navigation;
  const links = sections.map((title) => {
    const href = "/" + title.toLowerCase();
    return (
      <Link
        key={href}
        href={href}
        aria-current={
          pathname === href || pathname.startsWith(href + "/")
            ? "page"
            : undefined
        }
        className="py-2 hover:underline aria-[current=page]:underline"
      >
        {title}
      </Link>
    );
  });

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:bg-background focus:p-4"
      >
        Skip to content
      </a>
      <div className="gallery flex h-[68px] items-center justify-between lg:h-[84px]">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-semibold tracking-[-.04em] sm:text-2xl"
        >
          <Image
            src="/globe.svg"
            width={36}
            height={36}
            alt=""
            className="size-7 sm:size-9"
          />
          GalleryGlobe
        </Link>
        <nav
          className="hidden items-center gap-8 text-[15px] font-medium lg:flex xl:gap-10"
          aria-label="Main"
        >
          {links}
        </nav>
        <div className="flex items-center gap-1 sm:gap-4 lg:gap-8">
          <SearchPopover />
          {status === "loading" ? (
            <span className="w-16" />
          ) : session?.user ? (
            <UserMenu email={session.user.email} />
          ) : (
            <Button asChild className="h-10 px-5 max-sm:hidden">
              <Link href="/auth/login">Sign in</Link>
            </Button>
          )}
          <Sheet>
            <SheetTrigger asChild>
              <button
                className="grid size-10 place-items-center lg:hidden"
                aria-label="Open menu"
              >
                <Menu />
              </button>
            </SheetTrigger>
            <SheetContent side="right" aria-describedby={undefined}>
              <SheetTitle>GalleryGlobe</SheetTitle>
              <nav
                className="mt-8 flex flex-col gap-3 text-lg"
                aria-label="Mobile"
              >
                {links.map((link) => (
                  <SheetClose key={link.key} asChild>
                    {link}
                  </SheetClose>
                ))}
                {!session?.user && (
                  <SheetClose asChild>
                    <Link className="border-t pt-5" href="/auth/login">
                      Sign in
                    </Link>
                  </SheetClose>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
