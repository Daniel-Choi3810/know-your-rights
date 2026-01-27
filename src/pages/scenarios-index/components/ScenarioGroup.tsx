import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import type {
  ScenarioContext,
  ScenarioData,
} from "../../scenario-detail/types";
import { SCENARIO_CONTEXTS } from "../../scenario-detail/types";
import { CONTEXT_ICONS, SCENARIO_ID_BY_TITLE } from "../constants";
import { ScenarioCard } from "./ScenarioCard";

interface ScenarioGroupProps {
  context: ScenarioContext;
  scenarios: ScenarioData[];
  onScenarioSelect: (id: string) => void;
}

export function ScenarioGroup({
  context,
  scenarios,
  onScenarioSelect,
}: ScenarioGroupProps) {
  const { largeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("title", largeTextMode);

  const Icon = CONTEXT_ICONS[context];
  const contextLabel = SCENARIO_CONTEXTS[context];

  return (
    <section>
      <h3
        className={cn(
          "text-muted-foreground text-gray-500 mb-4 flex items-center gap-2",
          headingClass,
        )}
      >
        <span className="text-primary">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        {contextLabel}
      </h3>

      <div className="space-y-2">
        {scenarios.map((scenario) => {
          const scenarioId = SCENARIO_ID_BY_TITLE[scenario.title] ?? "";
          return (
            <ScenarioCard
              key={scenarioId}
              title={scenario.title}
              preview={scenario.checklist[0] ?? ""}
              onClick={() => onScenarioSelect(scenarioId)}
            />
          );
        })}
      </div>
    </section>
  );
}
