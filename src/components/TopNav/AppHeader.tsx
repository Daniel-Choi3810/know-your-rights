import { cn } from "@/lib/utils";
import { useOfflineStatus } from "@/lib/hooks/useOfflineStatus";

type AppHeaderProps = {
  /** Optional slot for future controls (e.g., Language toggle) */
  rightSlot?: preact.ComponentChildren;
};

export function AppHeader({ rightSlot }: AppHeaderProps) {
  const { offlineReady, needsReload, badgeText, reload } = useOfflineStatus();

  return (
    <header
      className={cn(
        "bg-background border-b border-border/30",
        "px-4 sm:px-6",
        // Slightly larger overall header
        "py-5 sm:py-4",
      )}
    >
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between gap-3">
          {/* Left: Title + trust hook */}
          <div className="min-w-0 flex-1">
            <h1
              className={cn(
                "truncate",
                "text-xl sm:text-2xl font-semibold text-foreground tracking-tight",
              )}
            >
              Know Your Rights
            </h1>

            <p
              className={cn(
                "mt-0.5",
                "italic font-medium",
                "truncate",
                // Calm, visible, but not competing with content
                "text-xs sm:text-sm text-muted-foreground",
              )}
            >
              Private and Offline
            </p>
          </div>

          {/* Right: offline status + future controls */}
          <div className="flex items-center gap-2 shrink-0">
            {needsReload ? (
              <button
                type="button"
                onClick={reload}
                className={cn(
                  "border rounded-2xl",
                  "px-3 py-1.5",
                  "text-[11px] leading-tight whitespace-nowrap",
                  "border-primary/50 text-primary bg-primary/10",
                  "transition-colors motion-reduce:transition-none",
                  "hover:bg-primary/20 active:bg-primary/30",
                  "focus-visible:outline-none focus-visible:ring-2",
                  "focus-visible:ring-primary focus-visible:ring-offset-2",
                )}
                aria-label="Finish offline setup by reloading the page"
              >
                ↻ Finish setup
              </button>
            ) : (
              <span
                className={cn(
                  "border rounded-2xl",
                  "px-3 py-1.5",
                  "text-[11px] leading-tight whitespace-nowrap",
                  "transition-colors motion-reduce:transition-none",
                  offlineReady
                    ? "border-border/50 text-muted-foreground"
                    : "border-border/40 text-muted-foreground/70",
                )}
                aria-label={badgeText}
                title={badgeText}
              >
                {offlineReady ? `✓ ${badgeText}` : badgeText}
              </span>
            )}

            {/* Reserved for language toggle or other header utilities */}
            {rightSlot}
          </div>
        </div>
      </div>
    </header>
  );
}
