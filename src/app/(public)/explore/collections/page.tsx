"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "~/components/ui/card";
import { Loading } from "~/components/ui/loading";
import { FolderPlus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getPublicCollections } from "~/server/actions/user_features/collections";

export default function ExploreCollectionsPage() {
  const [collections, setCollections] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCollections = async () => {
      const data = await getPublicCollections();
      setCollections(data.data ?? []);
      setIsLoading(false);
    };

    void loadCollections();
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="gallery py-10 md:py-14">
      <div className="mb-8">
        <h1 className="page-title">Explore Collections</h1>
        <p className="mt-2 text-muted-foreground">
          Discover curated collections from the community
        </p>
      </div>

      {collections.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No public collections available</p>
        </Card>
      ) : (
        <div className="gallery-grid">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.id}`}
              className="hover:[&_h3]:underline"
            >
              <Card className="overflow-hidden rounded-none border-none bg-transparent">
                <div className="relative aspect-[3/2] bg-muted">
                  {collection.previewImage ? (
                    <Image
                      src={collection.previewImage}
                      alt={collection.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <FolderPlus className="h-12 w-12 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <CardContent className="px-0 pt-3">
                  <h3 className="font-medium">
                    {collection.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    By {collection.user.name}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {collection.itemCount} {collection.itemCount === 1 ? 'item' : 'items'}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}