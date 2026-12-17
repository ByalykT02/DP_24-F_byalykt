"use client";

import {
  LogOut,
  User,
  Heart,
  History,
  UserCircle,
  FolderPlus,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { Button } from "~/components/ui/button";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import Link from "next/link";

interface UserMenuProps {
  email: string | null | undefined;
}

export function UserMenu({ email }: UserMenuProps) {
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.refresh();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          aria-label="Account menu"
          size="sm"
          className="h-10 gap-2 max-sm:w-10 max-sm:px-0"
        >
          <UserCircle className="h-5 w-5" />
          <span className="hidden max-w-[130px] truncate sm:block">
            {email}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Account</p>
            <p className="break-all text-xs leading-normal text-muted-foreground">
              {email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {[
            { href: "/profile", title: "Profile", Icon: User },
            { href: "/collections", title: "My collections", Icon: FolderPlus },
            {
              href: "/explore/collections",
              title: "Public collections",
              Icon: FolderPlus,
            },
            { href: "/favorites", title: "Favorites", Icon: Heart },
            { href: "/history", title: "Viewing history", Icon: History },
          ].map(({ href, title, Icon }) => (
            <DropdownMenuItem asChild key={href}>
              <Link href={href} className="cursor-pointer gap-2">
                <Icon size={16} /> {title}
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleSignOut}
          className="cursor-pointer text-red-600 focus:text-red-600"
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Sign Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
