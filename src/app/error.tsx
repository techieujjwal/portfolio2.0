"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Home, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log only a reference ID; detailed diagnostics belong in server logs.
    console.error("[app-error]", error.digest ?? "unexpected client error");
  }, [error]);

  return (
    <div className="relative flex min-h-[85vh] items-center bg-background px-5 py-32 md:px-10 lg:px-14">
      <div className="relative mx-auto w-full max-w-[1380px]">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
          Error — something broke
        </p>
        <h1 className="mt-5 max-w-2xl text-balance text-5xl font-bold leading-[0.96] tracking-[-0.05em] text-foreground sm:text-6xl md:text-7xl">
          That didn&apos;t <span className="text-accent">compile.</span>
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
          An unexpected error interrupted this page. It&apos;s been logged;
          try again or head back home.
        </p>
        {error.digest ? (
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
            Reference: {error.digest}
          </p>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button type="button" size="lg" onClick={() => reset()}>
            <RotateCcw className="h-4 w-4" />
            Try again
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/">
              <Home className="h-4 w-4" />
              Back home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
