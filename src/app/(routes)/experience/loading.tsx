import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto max-w-[1380px] px-5 pb-24 pt-36 md:px-10 lg:px-14"
    >
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-5 h-12 w-80" />
      <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
        </div>
        <Skeleton className="h-80 rounded-2xl" />
      </div>
      <span className="sr-only">Loading experience…</span>
    </div>
  );
}
