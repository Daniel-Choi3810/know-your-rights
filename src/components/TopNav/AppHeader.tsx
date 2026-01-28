import { cn } from "@/lib/utils";

/**
 * Persistent app header shown on all pages.
 * Left: App title "Know Your Rights"
 * Right: Trust badge with offline + privacy info
 */
export function AppHeader() {
  return (
    <header className="bg-background border-b border-border/30 px-6 py-3">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between gap-3">
          <h1 className="truncate text-lg font-semibold text-foreground">
            Know Your Rights
          </h1>

          <span className="border border-gray-300 rounded-2xl px-3 py-1 text-xs text-muted-foreground whitespace-nowrap">
            ✓ Offline • No data collected
          </span>
        </div>
      </div>
    </header>
  );
}
