import { cn } from "@/lib/utils";
import { getTextSizeClass } from "@/lib/textSize";
import type { SituationContext } from "../../situation-detail/types";
import { CONTEXT_ICONS } from "../constants";

interface FilterPillsProps {
  filters: ReadonlySet<SituationContext>;
  onToggle: (context: SituationContext) => void;
  onReset: () => void;
}

const FILTER_OPTIONS = [
  { context: "home", label: "At home" },
  { context: "public", label: "In public" },
  { context: "work", label: "At work" },
  { context: "vehicle", label: "In a car" },
  { context: "custody", label: "Arrested / detained" },
  { context: "witness", label: "Helping someone else" },
] as const;

export function FilterPills({ filters, onToggle, onReset }: FilterPillsProps) {
  const bodyClass = getTextSizeClass("body");
  const hasActive = filters.size > 0;

  return (
    <div role="group" aria-label="Filter by situation">
      <div className="flex flex-wrap gap-2">
        {FILTER_OPTIONS.map(({ context, label }) => {
          const Icon = CONTEXT_ICONS[context];
          const isActive = filters.has(context);
          return (
            <button
              key={context}
              type="button"
              aria-pressed={isActive}
              onClick={() => onToggle(context)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4",
                "min-h-[44px]",
                "font-medium border-2",
                "transition-colors motion-reduce:transition-none",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                isActive
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground border-border/50 hover:border-primary/50 hover:bg-muted",
                bodyClass,
              )}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>

      {hasActive && (
        <button
          type="button"
          onClick={onReset}
          className={cn(
            "mt-2 text-muted-foreground underline",
            "min-h-[44px] px-1 rounded",
            "transition-colors motion-reduce:transition-none",
            "hover:text-foreground",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-primary focus-visible:ring-offset-2",
            getTextSizeClass("caption"),
          )}
        >
          Reset filters
        </button>
      )}
    </div>
  );
}
