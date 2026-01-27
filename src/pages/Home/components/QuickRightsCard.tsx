import { Shield as ShieldIcon } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

interface QuickRightsCardProps {
  onNavigate: () => void;
}

export function QuickRightsCard({ onNavigate }: QuickRightsCardProps) {
  const { largeTextMode } = useAccessibility();
  const titleClass = getTextSizeClass("title", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <button
      type="button"
      onClick={onNavigate}
      className={cn(
        "w-full p-6 flex items-start gap-4 text-left rounded-lg",
        // Softened border (50% opacity) reduces visual boxing
        "border border-border/50 bg-card",
        // Targeted transitions with reduced motion support
        "transition-colors motion-reduce:transition-none",
        "hover:bg-muted hover:border-primary/50",
        "active:bg-muted/70",
        // Consistent focus ring pattern
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-primary focus-visible:ring-offset-2"
      )}
    >
      <ShieldIcon
        className="h-8 w-8 shrink-0 mt-1 text-primary"
        aria-hidden="true"
      />
      <div className="flex-1">
        <h2 className={cn("font-bold text-primary", titleClass)}>
          Quick Rights
        </h2>
        <p className={cn("text-muted-foreground mt-1", bodyClass)}>
          2-minute essentials when you need them
        </p>
      </div>
    </button>
  );
}
