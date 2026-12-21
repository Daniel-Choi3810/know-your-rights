import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { IdCard } from "lucide-react";
import type { RefObject } from "preact";
import { useCallback, useEffect, useState } from "preact/hooks";

const TOOLTIP_KEY = "rightsCardTooltipDismissed";
const TOOLTIP_ID = "rights-card-tooltip";

interface RightsCardFABProps {
  onClick: () => void;
  fabRef: RefObject<HTMLButtonElement>;
}

export function RightsCardFAB({ onClick, fabRef }: RightsCardFABProps) {
  const t = useT();
  const [showTooltip, setShowTooltip] = useState(
    () => !localStorage.getItem(TOOLTIP_KEY),
  );

  const dismissTooltip = useCallback(() => {
    setShowTooltip(false);
    localStorage.setItem(TOOLTIP_KEY, "true");
  }, []);

  const handleClick = useCallback(() => {
    dismissTooltip();
    onClick();
  }, [dismissTooltip, onClick]);

  // Auto-dismiss after 6 seconds
  useEffect(() => {
    if (!showTooltip) return;
    const timer = setTimeout(dismissTooltip, 6000);
    return () => clearTimeout(timer);
  }, [showTooltip, dismissTooltip]);

  return (
    <div className="rights-card-fab fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40">
      {/* Tooltip */}
      {showTooltip && (
        <div
          role="tooltip"
          id={TOOLTIP_ID}
          className={cn(
            "absolute bottom-full right-0 mb-2",
            "px-3 py-1.5 rounded-lg",
            "bg-background text-foreground text-sm font-medium",
            "shadow-md border border-border/50",
            "whitespace-nowrap cursor-pointer select-none",
            "animate-in fade-in duration-300",
            "motion-reduce:animate-none",
          )}
          onClick={dismissTooltip}
        >
          {t("fab.showRightsCard")}
          {/* Arrow */}
          <div
            className="absolute top-full right-5 border-[6px] border-transparent border-t-background"
            style={{ filter: "drop-shadow(0 1px 1px rgb(0 0 0 / 0.05))" }}
            aria-hidden="true"
          />
        </div>
      )}

      {/* FAB */}
      <button
        ref={fabRef}
        type="button"
        onClick={handleClick}
        aria-label={t("fab.showRightsCard")}
        aria-describedby={showTooltip ? TOOLTIP_ID : undefined}
        className={cn(
          "h-10 px-2 rounded-full",
          "bg-primary/95 text-primary-foreground",
          "flex items-center justify-center gap-2",
          "shadow-lg",
          "transition-opacity duration-200 ease-out",
          "hover:opacity-90 active:opacity-80",
          "motion-reduce:transition-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        )}
      >
        <IdCard className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="text-sm font-semibold whitespace-nowrap">
          {t("rightsCard.fabLabel")}
        </span>
      </button>
    </div>
  );
}
