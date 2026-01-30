import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useOfflineStatus } from "@/lib/hooks/useOfflineStatus";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Earth } from "lucide-react";

export function AppHeader() {
  const { offlineReady, needsReload, badgeText, reload } = useOfflineStatus();
  const t = useT();

  return (
    <header
      className={cn(
        "bg-background border-b border-border/30",
        "px-4 sm:px-6",
        "py-5 sm:py-4",
      )}
    >
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between gap-3">
          {/* Left: Title + trust hook */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 min-w-0">
              <Earth className="w-4 shrink-0" />

              <h1
                className={cn(
                  "truncate",
                  "text-lg sm:text-2xl font-semibold text-foreground tracking-tight",
                  // Only hide on extremely tight screens
                  "max-[360px]:hidden",
                )}
              >
                {t("header.title")}
              </h1>
            </div>

            <p
              className={cn(
                "mt-0.5 italic font-medium truncate",
                "text-xs sm:text-sm text-muted-foreground",
                // Optionally hide tagline slightly earlier than title
                "max-[300px]:hidden",
              )}
            >
              {t("header.tagline")}
            </p>
          </div>
          {/* Right: offline status + language toggle */}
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
                aria-label={t("header.finishSetupAria")}
              >
                {t("header.finishSetup")}
              </button>
            ) : (
              <span
                className={cn(
                  "border rounded-2xl",
                  "px-1.5 py-1.5",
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

            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}
