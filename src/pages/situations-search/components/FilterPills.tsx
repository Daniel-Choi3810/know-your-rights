import { cn } from "@/lib/utils";
import { getTextSizeClass } from "@/lib/textSize";
import { useT, type TranslationKey } from "@/lib/i18n";
import type { SituationContext } from "../../situation-detail/types";
import { CONTEXT_ICONS } from "../constants";

interface FilterPillsProps {
  filters: ReadonlySet<SituationContext>;
  onToggle: (context: SituationContext) => void;
  onReset: () => void;
}

const FILTER_OPTIONS: readonly {
  context: SituationContext;
  labelKey: TranslationKey;
}[] = [
  { context: "home", labelKey: "filter.home" },
  { context: "public", labelKey: "filter.public" },
  { context: "work", labelKey: "filter.work" },
  { context: "vehicle", labelKey: "filter.vehicle" },
  { context: "custody", labelKey: "filter.custody" },
  { context: "witness", labelKey: "filter.witness" },
] as const;

export function FilterPills({ filters, onToggle, onReset }: FilterPillsProps) {
  const t = useT();
  const bodyClass = getTextSizeClass("body");
  const captionClass = getTextSizeClass("caption");
  const hasActive = filters.size > 0;

  return (
    <div role="group" aria-label={t("search.filterBy")}>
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
        <div className="flex flex-col gap-y-3">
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
            {FILTER_OPTIONS.map(({ context, labelKey }) => {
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
                  {t(labelKey)}
                </button>
              );
            })}
          </div>
          {hasActive && (
            <div>
              <button
                type="button"
                onClick={onReset}
                aria-label={t("search.resetFilters")}
                className={cn(
                  "shrink-0 snap-start",
                  "inline-flex items-center rounded-full px-3",
                  "min-h-0! min-w-0!",
                  "border-2",
                  "text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-muted",
                  "transition-colors motion-reduce:transition-none",
                  "focus-visible:outline-none focus-visible:ring-2",
                  "focus-visible:ring-primary focus-visible:ring-offset-2",
                  captionClass,
                )}
              >
                {t("search.clear")}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
