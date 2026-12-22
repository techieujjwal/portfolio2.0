import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto max-w-[1380px] px-5 pb-24 pt-36 md:px-10 lg:px-14"
    >
      <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Skeleton className="h-3 w-20" />
          <Skeleton className="mt-5 h-12 w-72" />
          <div className="mt-8 space-y-4">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-11/12" />
            <Skeleton className="h-5 w-4/5" />
          </div>
        </div>
        <div className="space-y-6 lg:pt-12">
          <Skeleton className="h-36 rounded-2xl" />
          <Skeleton className="h-48 rounded-2xl" />
        </div>
      </div>
      <span className="sr-only">Loading about page…</span>
    </div>
  );
}
