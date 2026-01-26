import type { LucideIcon } from "lucide-react";

export interface Scenario {
  id: string;
  title: string;
  hint: string;
  icon: LucideIcon;
}

interface ScenarioButtonProps {
  scenario: Scenario;
  largeTextMode: boolean;
  onNavigate: (id: string) => void;
}

export function ScenarioButton({
  scenario,
  largeTextMode,
  onNavigate,
}: ScenarioButtonProps) {
  const Icon = scenario.icon;
  const baseTextClass = largeTextMode ? "text-lg" : "text-base";

  return (
    <button
      type="button"
      onClick={() => onNavigate(scenario.id)}
      className="flex h-full w-full flex-col rounded-lg border border-border bg-card p-4 text-left transition-colors hover:bg-muted hover:border-primary active:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
      <div className="mt-3 flex flex-col">
        <p className={`font-semibold text-foreground ${baseTextClass}`}>
          {scenario.title}
        </p>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
          {scenario.hint}
        </p>
      </div>
    </button>
  );
}
