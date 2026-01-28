import { ArrowDown, Shield as ShieldIcon } from "lucide-react";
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
        "w-full p-6 flex items-start gap-4 text-left rounded-lg shadow-lg shadow-blue-200",
        // Primary CTA styling - slightly more prominent
        "border-2 border-primary/30 bg-primary/5",
        // Targeted transitions with reduced motion support
        "transition-colors motion-reduce:transition-none",
        "hover:bg-primary/10 hover:border-primary/50",
        "active:bg-primary/15",
        // Consistent focus ring pattern
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-primary focus-visible:ring-offset-2",
      )}
    >
      <ShieldIcon
        className="h-8 w-8 shrink-0 mt-1 text-primary"
        aria-hidden="true"
      />
      <div className="flex-1">
        <h2 className={cn("font-bold text-primary", titleClass)}>Key Rights</h2>
        <p className={cn("text-muted-foreground mt-1", bodyClass)}>
          <span className="font-bold">Click Here</span> for your rights in the
          USA.
        </p>
        <div
          className={cn(
            "text-muted-foreground/70",
            "flex items-center mt-2 space-x-1",
            captionClass,
          )}
        >
          <p>Or, click a situation below</p>
          <ArrowDown width="20px" />
        </div>
      </div>
    </button>
  );
}
