import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto max-w-[1380px] px-5 pb-24 pt-36 md:px-10 lg:px-14"
    >
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-5 h-12 w-72 sm:w-96" />
      <Skeleton className="mt-4 h-5 w-full max-w-lg" />
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <Skeleton className="h-80 rounded-2xl" />
        <Skeleton className="h-80 rounded-2xl" />
      </div>
      <span className="sr-only">Loading projects…</span>
    </div>
  );
}
