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
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
      <Button
        type="button"
        variant="outline"
        onClick={onMoreDetails}
        className={cn("flex-1 border-border/50 hover:bg-muted h-10", bodyClass)}
      >
        More details
      </Button>
      <Button
        type="button"
        variant="ghost"
        onClick={onEmergencyChecklist}
        className={cn("flex-1 hover:bg-muted h-10", bodyClass)}
      >
        Emergency checklist
      </Button>
    </div>
  );
}
