import { Button } from "@/components/ui/button";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

interface ActionButtonsProps {
  onMoreDetails: () => void;
  onEmergencyChecklist: () => void;
}

export function ActionButtons({
  onMoreDetails,
  onEmergencyChecklist,
}: ActionButtonsProps) {
  const { largeTextMode } = useAccessibility();
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <div className="mt-8 pt-4 border-t border-border/20">
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onMoreDetails}
          className={cn(
            "flex-1 h-9 border-border/30 text-muted-foreground",
            "hover:bg-muted/50 hover:text-foreground",
            captionClass
          )}
        >
          More details
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={onEmergencyChecklist}
          className={cn(
            "flex-1 h-9 text-muted-foreground",
            "hover:bg-muted/50 hover:text-foreground",
            captionClass
          )}
        >
          Emergency checklist
        </Button>
      </div>
    </div>
  );
}
