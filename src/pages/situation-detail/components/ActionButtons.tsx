import { Button } from "@/components/ui/button";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";
import { BackButton } from "@/components/BackButton";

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
    <div className="mt-8 pt-4 border-t border-border/20">
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onMoreDetails}
          className={cn(
            "flex-1 min-h-11 border-border/30 text-muted-foreground",
            "hover:bg-muted/50 hover:text-foreground",
            captionClass,
          )}
        >
          {t("detail.moreDetails")}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={onEmergencyChecklist}
          className={cn(
            "flex-1 min-h-11 text-muted-foreground",
            "hover:bg-muted/50 hover:text-foreground",
            captionClass,
          )}
        >
          {t("detail.immediateRights")}
        </Button>
      </div>

      {/* Bottom back button for users who scroll to end */}
      <BackButton onBack={onBack} />
    </div>
  );
}
