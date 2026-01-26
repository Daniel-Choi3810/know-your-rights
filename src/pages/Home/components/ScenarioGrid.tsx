import { Button } from "@/components/ui/button";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { ScenarioButton, type Scenario } from "./ScenarioButton";

interface ScenarioGridProps {
  scenarios: readonly Scenario[];
  onScenarioSelect: (id: string) => void;
  onViewAll: () => void;
}

export function ScenarioGrid({
  scenarios,
  onScenarioSelect,
  onViewAll,
}: ScenarioGridProps) {
  const { largeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("heading", largeTextMode);

  return (
    <section aria-labelledby="scenarios-heading">
      <h2
        id="scenarios-heading"
        className={cn("font-semibold text-foreground mb-4", headingClass)}
      >
        What's happening right now?
      </h2>

      <div className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {scenarios.map((scenario) => (
          <ScenarioButton
            key={scenario.id}
            scenario={scenario}
            onNavigate={onScenarioSelect}
          />
        ))}
      </div>

      <Button
        type="button"
        variant="ghost"
        onClick={onViewAll}
        className="w-full mt-4 justify-center py-3 font-medium text-primary hover:bg-muted/50"
      >
        Browse all scenarios →
      </Button>
    </section>
  );
}
