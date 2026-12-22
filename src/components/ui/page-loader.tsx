export function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[70vh] items-center justify-center bg-background"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative flex h-11 w-11 items-center justify-center">
          <span className="absolute inset-0 rounded-md border border-border-strong" />
          <span className="absolute inset-0 animate-spin-slow rounded-md border-t-2 border-accent" />
          <span className="font-mono text-[10px] font-bold tracking-tight text-accent">
            US
          </span>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          Loading
        </p>
      </div>
    </div>
  );
}
