"use client";

import { useCallback, useEffect, useState } from "react";
import { Card } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Loading } from "~/components/ui/loading";
import { Trash2 } from "lucide-react";
import { ArtworkGrid } from "~/components/common/artwork-grid";
import { useSession } from "next-auth/react";
import {
  clearFavorites,
  getFavorites,
} from "~/server/actions/user_features/favorites";
import { UserFavorite, UserFavorites } from "~/lib/types/favorite";

export default function FavoritesPage() {
  const { data: session } = useSession();
  const [favorites, setFavorites] = useState<UserFavorites>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadFavorites = useCallback(async () => {
    if (!session?.user?.id) return;

    try {
      const response = await getFavorites(session.user.id);

      if (!response.success) {
        setError(response.error ?? "Failed to load favorites");
        setFavorites([]);
      } else {
        const validFavorites = (response.data ?? []).filter(
          (c): c is UserFavorite => c != null,
        );
        setFavorites(validFavorites);
        setError(null);
      }
    } catch (err) {
      setError("Failed to load favorites");
      setFavorites([]);
    } finally {
      setIsLoading(false);
    }
  }, [session?.user?.id]);

  useEffect(() => {
    void loadFavorites();
  }, [loadFavorites]);

  const handleClearFavorites = async () => {
    if (!session?.user?.id) return;

    const result = await clearFavorites(session.user.id);
    if (result.success) {
      setFavorites([]);
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="gallery py-10 md:py-14">
        <Card className="p-8 text-center">
          <p className="text-destructive">{error}</p>
          <Button
            variant="outline"
            onClick={() => window.location.reload()}
            className="mt-4"
          >
            Retry
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="gallery py-10 md:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="page-title break-words">Favorites</h1>
        {favorites.length > 0 && (
          <Button
            variant="destructive"
            onClick={handleClearFavorites}
            className="gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear Favorites
          </Button>
        )}
      </div>

      {favorites.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No favorites yet</p>
        </Card>
      ) : (
        <ArtworkGrid
          artworks={favorites.map(({ artwork, artist }) => ({
            ...artwork,
            artistName: artist.artistName,
          }))}
        />
      )}
    </div>
  );
}
