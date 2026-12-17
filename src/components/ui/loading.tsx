import { Loader2 } from "lucide-react";

export function Loading() {
  return (
    <div role="status" className="flex min-h-[45vh] items-center justify-center gap-3 text-muted-foreground">
      <Loader2 className="size-5 animate-spin" /> Loading gallery…
    </div>
  );
}
