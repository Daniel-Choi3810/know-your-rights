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
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <button
      type="button"
      onClick={onNavigate}
      className={cn(
        "w-full p-6 flex items-start gap-4 text-left rounded-lg",
        // Primary CTA styling - slightly more prominent
        "border-2 border-primary/30 bg-primary/5",
        // Targeted transitions with reduced motion support
        "transition-colors motion-reduce:transition-none",
        "hover:bg-primary/10 hover:border-primary/50",
        "active:bg-primary/15",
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
          Key rights that apply (U.S.)
        </h2>
        <p className={cn("text-muted-foreground mt-1", bodyClass)}>
          A fast overview of basic rights that often apply nationwide.
        </p>
        <p className={cn("text-muted-foreground/70 mt-2", captionClass)}>
          For step-by-step actions and exact phrases, pick a situation below.
        </p>
      </div>
    </button>
  );
}
