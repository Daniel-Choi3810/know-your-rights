import { Button } from "@/components/ui/button";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { SituationButton, type Situation } from "./SituationButton";

interface SituationGridProps {
  situations: readonly Situation[];
  onSituationSelect: (id: string) => void;
  onViewAll: () => void;
}

export function SituationGrid({
  situations,
  onSituationSelect,
  onViewAll,
}: SituationGridProps) {
  const { largeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("heading", largeTextMode);

  return (
    <section aria-labelledby="situations-heading">
      <h2
        id="situations-heading"
        className={cn("font-semibold text-foreground mb-4", headingClass)}
      >
        What's happening right now?
      </h2>

      <div className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {situations.map((situation) => (
          <SituationButton
            key={situation.id}
            situation={situation}
            onNavigate={onSituationSelect}
          />
        ))}
      </div>

      <Button
        type="button"
        variant="ghost"
        onClick={onViewAll}
        className="w-full mt-4 justify-center py-3 font-medium text-primary hover:bg-muted/50"
      >
        Click for all situations →
      </Button>
    </section>
  );
}
