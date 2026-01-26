import { Button } from "@/components/ui/button";
import { ScenarioButton, type Scenario } from "./ScenarioButton";

interface ScenarioGridProps {
  scenarios: Scenario[];
  largeTextMode: boolean;
  onScenarioSelect: (id: string) => void;
  onViewAll: () => void;
}

export function ScenarioGrid({
  scenarios,
  largeTextMode,
  onScenarioSelect,
  onViewAll,
}: ScenarioGridProps) {
  const headingClass = largeTextMode ? "text-2xl" : "text-xl";

  return (
    <section aria-labelledby="scenarios-heading">
      <h2
        id="scenarios-heading"
        className={`font-semibold text-foreground mb-4 ${headingClass}`}
      >
        What's happening right now?
      </h2>

      <div
        className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4"
        role="list"
        aria-label="Scenario options"
      >
        {scenarios.map((scenario) => (
          <ScenarioButton
            key={scenario.id}
            scenario={scenario}
            largeTextMode={largeTextMode}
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
