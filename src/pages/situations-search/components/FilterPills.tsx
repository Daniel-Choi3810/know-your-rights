import { useT, type TranslationKey } from "@/lib/i18n";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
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
      <div className="flex flex-col">
        {/* Pills */}
        <div
          className={cn(
            "grid grid-cols-3 gap-2 gap-y-3",
            // keep the grid tight and consistent on small screens
            "sm:gap-3",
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
                  // layout
                  "inline-flex items-center justify-center gap-2",
                  "h-4 max-w-28 rounded-full py-4",
                  "min-w-0! min-h-0!",
                  // type
                  "text-sm font-medium leading-none",
                  // look (clean + light)
                  "border bg-background",
                  "shadow-sm",
                  // behavior
                  "select-none touch-manipulation",
                  "transition-colors duration-200 motion-reduce:transition-none",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2",
                  // state
                  isActive
                    ? "bg-primary text-primary-foreground border-primary"
                    : "text-foreground hover:bg-muted/50 hover:border-border",
                  bodyClass,
                )}
              >
                <Icon
                  className="h-4 w-4 shrink-0 opacity-80"
                  aria-hidden="true"
                />
                {/* keeps labels from feeling clunky; centers nicely */}
                <span className="truncate">{t(labelKey)}</span>
              </button>
            );
          })}
        </div>

        {/* Clear (make it NOT compete with filters) */}
        {hasActive && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onReset}
              aria-label={t("search.resetFilters")}
              className={cn(
                "text-xs font-medium",
                "text-muted-foreground hover:text-foreground",
                "underline underline-offset-4",
                "transition-colors duration-200 motion-reduce:transition-none",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2",
                captionClass,
              )}
            >
              {t("search.clear")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
