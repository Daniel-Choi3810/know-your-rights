import { cn } from "@/lib/utils";
import { useOfflineStatus } from "@/lib/hooks/useOfflineStatus";

/**
 * Persistent app header shown on all pages.
 * Left: App title "Know Your Rights"
 * Right: Trust badge with offline status + privacy info
 */
export function AppHeader() {
  const { offlineReady, badgeText } = useOfflineStatus();

  return (
    <header className="bg-background border-b border-border/30 px-6 py-3">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between gap-3">
          <h1 className="truncate text-lg font-semibold text-foreground">
            Know Your Rights
          </h1>

          <span
            className={cn(
              "border rounded-2xl px-3 py-1 text-xs whitespace-nowrap",
              "transition-colors motion-reduce:transition-none",
              offlineReady
                ? "border-gray-300 text-muted-foreground"
                : "border-border/50 text-muted-foreground/60",
            )}
          >
            {offlineReady ? `\u2713 ${badgeText}` : badgeText} · No data
            collected
          </span>
        </div>
      </div>
    </header>
  );
}
