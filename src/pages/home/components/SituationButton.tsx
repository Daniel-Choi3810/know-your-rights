import { useAccessibility } from "@/context/AccessibilityContext";
import { useT, type TranslationKey } from "@/lib/i18n";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export interface Situation {
  id: string;
  titleKey: TranslationKey;
  hintKey: TranslationKey;
  icon: LucideIcon;
}

interface SituationButtonProps {
  situation: Situation;
  onNavigate: (id: string) => void;
}

export function SituationButton({
  situation,
  onNavigate,
}: SituationButtonProps) {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const Icon = situation.icon;
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <button
      type="button"
      onClick={() => onNavigate(situation.id)}
      className={cn(
        "flex h-full w-full flex-col rounded-lg shadow-gray-300 shadow-lg",
        "border border-gray-300",
        "bg-card p-4 text-start",
        // Targeted transitions with reduced motion support
        "transition-colors motion-reduce:transition-none",
        "hover:bg-muted hover:border-primary/50",
        "active:bg-muted/70",
        // Consistent focus ring pattern
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-primary focus-visible:ring-offset-2",
      )}
    >
      <Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
      <div className="mt-3 flex flex-col">
        <p className={cn("font-semibold text-foreground", bodyClass)}>
          {t(situation.titleKey)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
          {/* {t(situation.hintKey)} */}
        </p>
      </div>
    </button>
  );
}
