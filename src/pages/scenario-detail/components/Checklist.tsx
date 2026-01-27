import { AlertCircle, ArrowDown, CheckCircle2 } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

interface ChecklistProps {
  items: string[];
  checkedItems: Record<string, boolean>;
  onToggle: (key: string) => void;
  scenarioId: string;
}

export function Checklist({
  items,
  checkedItems,
  onToggle,
  scenarioId,
}: ChecklistProps) {
  const { largeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("heading", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <section className="mb-10">
      <h2
        className={cn(
          "font-semibold text-foreground mb-4 flex items-center gap-2",
          headingClass,
        )}
      >
        <AlertCircle
          className="h-5 w-5 text-primary shrink-0"
          aria-hidden="true"
        />
        What to do right now
      </h2>

      <div className="space-y-2">
        {items.map((item, idx) => {
          const key = `${scenarioId}-${idx}`;
          const isChecked = !!checkedItems[key];

          return (
            <div key={key} className="grid grid-cols-[1.5rem_1fr] items-center">
              <div className="flex flex-col gap-3 items-center justify-center">
                <span
                  className={cn(
                    "text-xs font-medium tabular-nums",
                    isChecked ? "text-muted-foreground" : "text-foreground",
                  )}
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>
                {idx + 1 < items.length && (
                  <ArrowDown
                    strokeWidth={3}
                    size={12}
                    className="text-muted-foreground"
                    aria-hidden="true"
                  />
                )}
              </div>
              <button
                type="button"
                onClick={() => onToggle(key)}
                aria-pressed={isChecked}
                aria-label={`Step ${idx + 1}: ${item}`}
                className={cn(
                  "text-left p-4 rounded-lg",
                  "flex gap-3 items-start min-h-11",
                  "transition-colors motion-reduce:transition-none",
                  "hover:bg-muted/50 active:bg-muted/70",
                  "focus-visible:outline-none focus-visible:ring-2",
                  "focus-visible:ring-primary focus-visible:ring-offset-2",
                  isChecked
                    ? "bg-muted/40 border border-primary/20 text-muted-foreground"
                    : "bg-card border border-border/50",
                )}
              >
                <span className="shrink-0 mt-0.5">
                  {isChecked ? (
                    <CheckCircle2
                      className="h-5 w-5 text-primary"
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="inline-flex h-5 w-5 rounded-full border border-border bg-background" />
                  )}
                </span>
                <p
                  className={cn(
                    "leading-relaxed",
                    isChecked ? "text-muted-foreground" : "text-foreground",
                    bodyClass,
                  )}
                >
                  {item}
                </p>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
