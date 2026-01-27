import { Badge } from "@/components/ui/badge";
import { Type as TypeIcon } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

interface HeaderProps {
  title: string;
  /** Use "muted" for secondary pages like About where status is less important */
  statusVariant?: "default" | "muted";
}

export function Header({ title, statusVariant = "default" }: HeaderProps) {
  const { largeTextMode, toggleLargeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("heading", largeTextMode);

  return (
    <header
      className={cn(
        "sticky top-0 z-10",
        // Removed border-b to reduce visual boxing; rely on subtle shadow instead
        "bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80",
        "shadow-sm",
      )}
    >
      <div className="mx-auto max-w-md px-4 py-2 sm:max-w-2xl sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <h1 className={cn("font-semibold text-foreground", headingClass)}>
            {title}
          </h1>

          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={cn(
                "font-medium rounded-md",
                statusVariant === "muted"
                  ? "text-xs text-muted-foreground/60 border-border/50"
                  : "text-xs text-muted-foreground border-border/50",
              )}
            >
              ✓ Offline
            </Badge>

            <button
              type="button"
              onClick={toggleLargeTextMode}
              aria-label={
                largeTextMode
                  ? "Disable large text mode"
                  : "Enable large text mode"
              }
              aria-pressed={largeTextMode}
              className={cn(
                // Fixed size for consistent focus ring
                "h-9 w-9 flex items-center justify-center",
                "rounded-lg",
                // Targeted transition with reduced motion support
                "transition-colors motion-reduce:transition-none",
                "hover:bg-muted active:bg-muted/70",
                // Consistent focus ring pattern (centered)
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                // Visual indicator when active
                largeTextMode && "bg-muted",
              )}
            >
              <TypeIcon
                className={cn(
                  "h-4 w-4",
                  largeTextMode ? "text-primary" : "text-muted-foreground",
                )}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
