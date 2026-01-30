import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

interface SituationCardProps {
  title: string;
  preview: string;
  onClick: () => void;
}

export function SituationCard({ title, preview, onClick }: SituationCardProps) {
  const { largeTextMode } = useAccessibility();
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full text-left p-4 rounded-lg shadow-gray-300 shadow-lg",
        "border border-gray-300 bg-card",
        "transition-all motion-reduce:transition-none",
        "hover:bg-muted hover:border-primary/50",
        "active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-primary focus-visible:ring-offset-2",
        "group",
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <p
            className={cn(
              "font-medium text-foreground leading-tight",
              "transition-colors motion-reduce:transition-none",
              "group-hover:text-primary",
              bodyClass,
            )}
          >
            {title}
          </p>
          <p className="text-muted-foreground mt-1 text-sm line-clamp-1">
            {preview}
          </p>
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground/60" />
      </div>
    </button>
  );
}
