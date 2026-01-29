import {
  AlertCircle as AlertCircleIcon,
  ArrowDown,
  ArrowDown as ArrowDownIcon,
  CheckCircle2 as CheckCircle2Icon,
  ChevronLeftIcon,
} from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";

interface ChecklistProps {
  items: string[];
  checkedItems: Record<string, boolean>;
  onToggle: (key: string) => void;
  situationId: string;
  situationTitle: string;
}

export function Checklist({
  items,
  checkedItems,
  onToggle,
  situationId,
  situationTitle,
}: ChecklistProps) {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const headingClass = getTextSizeClass("caption", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <section className="mb-10" aria-labelledby="checklist-heading">
      <div className="flex-col justify-end items-end">
        <h2
          id="checklist-heading"
          className={cn(
            "font-semibold text-foreground flex items-center gap-2",
            headingClass,
          )}
        >
          <AlertCircleIcon
            className="h-5 w-5 text-primary shrink-0"
            aria-hidden="true"
          />
          {situationTitle}
        </h2>
        <div className="flex items-center gap-x-1 text-xs text-muted-foreground ml-7 mt-0.5 mb-2">
          <p>{t("detail.checklistHint")}</p>
          <ArrowDown width="15px" />
        </div>
      </div>
      <div className="space-y-2" role="group" aria-label="Checklist steps">
        {items.map((item, idx) => {
          const key = `${situationId}-${idx}`;
          const isChecked = !!checkedItems[key];
          const checkboxId = `checkbox-${key}`;

          return (
            <div key={key} className="grid grid-cols-[1.5rem_1fr] items-center">
              <div className="flex flex-col gap-3 items-center justify-center">
                <span
                  className={cn(
                    "text-xs tabular-nums",
                    isChecked ? "text-muted-foreground" : "text-foreground",
                  )}
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>
                {idx + 1 < items.length && (
                  <ArrowDownIcon
                    strokeWidth={1}
                    size={10}
                    className="text-muted-foreground"
                    aria-hidden="true"
                  />
                )}
              </div>
              {/* Using role="checkbox" with aria-checked for proper state announcement */}
              <button
                type="button"
                id={checkboxId}
                onClick={() => onToggle(key)}
                role="checkbox"
                aria-checked={isChecked}
                aria-label={`Step ${idx + 1}: ${item}`}
                className={cn(
                  "text-left p-4 rounded-lg",
                  "flex gap-3 items-start min-h-11",
                  "transition-colors motion-reduce:transition-none",
                  "hover:bg-muted/50 active:bg-muted/70",
                  "focus-visible:outline-none focus-visible:ring-2",
                  "focus-visible:ring-primary focus-visible:ring-offset-2",
                  isChecked
                    ? "border-2 border-gray-400 text-muted-foreground"
                    : "bg-card border border-gray-300 shadow-md",
                )}
              >
                <span className="shrink-0 mt-0.5" aria-hidden="true">
                  {isChecked ? (
                    <CheckCircle2Icon className="h-5 w-5 text-primary" />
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
