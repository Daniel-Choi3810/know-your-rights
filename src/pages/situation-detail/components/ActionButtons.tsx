import { GhostBackButton } from "@/components/GhostBackButton";
import { Button } from "@/components/ui/button";
import { useAccessibility } from "@/context/AccessibilityContext";
import { useT } from "@/lib/i18n";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

interface ActionButtonsProps {
  onMoreDetails: () => void;
  onEmergencyChecklist: () => void;
  onBack: () => void;
}

export function ActionButtons({
  onMoreDetails,
  onEmergencyChecklist,
  onBack,
}: ActionButtonsProps) {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <div className="mt-8 pt-4 border-t border-border/80">
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
        <h3
          className={cn(
            "text-xs uppercase tracking-wide text-muted-foreground/70 mb-2 ml-1",
          )}
        >
          {t("rights.moreHelp")}
        </h3>
        <Button
          type="button"
          variant="default"
          onClick={onEmergencyChecklist}
          className={cn(
            "flex-1 flex gap-x-4 min-h-11 rounded-xl border-gray-300 col text-muted-foreground",
            "bg-primary text-primary-foreground",
            "shadow-sm ",
            "transition-colors motion-reduce:transition-none",
            "hover:bg-primary/90 active:bg-primary/85",
            // A11y focus ring
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-primary focus-visible:ring-offset-2",
            captionClass,
          )}
        >
          <span className={cn("font-semibold")}>
            {t("home.rightsCard.title")}
          </span>
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onMoreDetails}
          className={cn(
            "flex-1 min-h-11 rounded-xl border-gray-300 text-muted-foreground",
            "hover:bg-muted/50 hover:text-foreground",
            captionClass,
          )}
        >
          {t("detail.moreResources")}
        </Button>
      </div>

      {/* Bottom back button for users who scroll to end */}
      <GhostBackButton onBack={onBack} />
    </div>
  );
}
