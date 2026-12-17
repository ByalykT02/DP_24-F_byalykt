"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Loading } from "~/components/ui/loading";
import { Trash2, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { getViewingHistory, clearHistory } from "~/server/actions/user_features/history";
import { formatDistanceToNow } from "date-fns";
import { toast } from "src/hooks/use-toast";

export default function HistoryPage() {
  const { data: session } = useSession();
  const [history, setHistory] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = async () => {
    if (!session?.user?.id || !hasMore) return;

    try {
      const newPage = page + 1;
      const data = await getViewingHistory(session.user.id, newPage);
      
      if (data.length > 0) {
        setHistory(prev => [...prev, ...data]);
        setPage(newPage);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load more history",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    const loadInitialHistory = async () => {
      if (session?.user?.id) {
        try {
          const data = await getViewingHistory(session.user.id);
          setHistory(data);
          setHasMore(data.length === 20); // Assuming pageSize is 20
        } catch (error) {
          toast({
            title: "Error",
            description: "Failed to load viewing history",
            variant: "destructive",
          });
        } finally {
          setIsLoading(false);
        }
      }
    };

    void loadInitialHistory();
  }, [session?.user?.id]);

  const handleClearHistory = async () => {
    if (!session?.user?.id) return;

    try {
      const result = await clearHistory(session.user.id);
      if (result.success) {
        setHistory([]);
        setPage(1);
        setHasMore(true);
        toast({
          title: "Success",
          description: "History cleared successfully",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to clear history",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="gallery py-10 md:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="page-title break-words">Viewing History</h1>
        {history.length > 0 && (
          <Button
            variant="destructive"
            onClick={handleClearHistory}
            className="gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear History
          </Button>
        )}
      </div>

      {history.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No viewing history yet</p>
        </Card>
      ) : (
        <>
          <div className="gallery-grid">
            {history.map((item) => (
              <Link
                key={item.id}
                href={`/artworks/${item.artwork.contentId}`}
                className="hover:[&_h3]:underline"
              >
                <Card className="overflow-hidden rounded-none border-none bg-transparent">
                  <div className="relative aspect-[5/4]">
                    <Image
                      src={item.artwork.image}
                      alt={item.artwork.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority={history.indexOf(item) < 6}
                    />
                  </div>
                  <CardContent className="px-0 pt-3">
                    <h3 className="font-medium">
                      {item.artwork.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {item.artist.artistName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Viewed{" "}
                      {formatDistanceToNow(new Date(item.viewedAt), {
                        addSuffix: true,
                      })}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {hasMore && (
            <div className="mt-8 flex justify-center">
              <Button
                onClick={loadMore}
                variant="outline"
                className="gap-2"
                disabled={!hasMore}
              >
                <ChevronDown className="h-4 w-4" />
                Load More
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}