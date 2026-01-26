import type { LucideIcon } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

export interface Scenario {
  id: string;
  title: string;
  hint: string;
  icon: LucideIcon;
}

interface ScenarioButtonProps {
  scenario: Scenario;
  onNavigate: (id: string) => void;
}

export function ScenarioButton({ scenario, onNavigate }: ScenarioButtonProps) {
  const { largeTextMode } = useAccessibility();
  const Icon = scenario.icon;
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <button
      type="button"
      onClick={() => onNavigate(scenario.id)}
      className={cn(
        "flex h-full w-full flex-col rounded-lg",
        // Softened border (50% opacity) reduces visual boxing
        "border border-border/50",
        "bg-card p-4 text-left",
        // Targeted transitions with reduced motion support
        "transition-colors motion-reduce:transition-none",
        "hover:bg-muted hover:border-primary/50",
        "active:bg-muted/70",
        // Consistent focus ring pattern
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-primary focus-visible:ring-offset-2"
      )}
    >
      <Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
      <div className="mt-3 flex flex-col">
        <p className={cn("font-semibold text-foreground", bodyClass)}>
          {scenario.title}
        </p>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
          {scenario.hint}
        </p>
      </div>
    </button>
  );
}
