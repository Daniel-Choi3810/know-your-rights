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
  { context: "public", label: "Out in public" },
  { context: "work", label: "At work" },
  { context: "vehicle", label: "In a car" },
  { context: "custody", label: "Arrested" },
  { context: "witness", label: "Helping someone else" },
] as const;

export function FilterPills({ filters, onToggle, onReset }: FilterPillsProps) {
  const bodyClass = getTextSizeClass("body");
  const captionClass = getTextSizeClass("caption");
  const hasActive = filters.size > 0;

  return (
    <div role="group" aria-label="Filter by situation">
      {/* OUTER WRAPPER creates the “cut off pill” affordance */}
      <div className="relative -mx-4 px-4">
        {/* RIGHT EDGE FADE overlay (not interactive) */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 right-0 z-10 w-10",
            // Fade from transparent to page background
            "bg-linear-to-l from-background to-transparent",
          )}
        />
        <div
          className={cn(
            "flex gap-2 overflow-x-auto",
            "no-scrollbar",
            // Ensure content can tuck under the fade so the last pill looks clipped
            "pr-10",
            // Prevent layout jump from scrollbars on some browsers:
            "pb-1 -mb-1",
            // Smooth mobile horizontal intent:
            "touch-pan-x",
            // Nice snapping without feeling “carousel-y”
            "snap-x snap-mandatory",
          )}
        >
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
                  "shrink-0 snap-start",
                  "inline-flex items-center gap-2 rounded-full px-3",
                  "min-h-11",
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
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {label}
              </button>
            );
          })}

          {hasActive && (
            <button
              type="button"
              onClick={onReset}
              aria-label="Reset filters"
              className={cn(
                "shrink-0 snap-start",
                "inline-flex items-center rounded-full px-3",
                "min-h-11",
                "border-2 border-border/50",
                "text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-muted",
                "transition-colors motion-reduce:transition-none",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                captionClass,
              )}
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
