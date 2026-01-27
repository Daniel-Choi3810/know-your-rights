import { Badge } from "@/components/ui/badge";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { TextToggle } from "./TextToggle";
import { ChevronLeftIcon } from "lucide-react";
import { useLocation } from "preact-iso";

interface HeaderProps {
  title: string;
  /** Use "muted" for secondary pages like About where status is less important */
  statusVariant?: "default" | "muted";
  onBack: () => void;
}

export function Header({
  title,
  statusVariant = "default",
  onBack,
}: HeaderProps) {
  const { largeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("heading", largeTextMode);
  const { path } = useLocation();
  return (
    <header
      className={cn(
        "sticky top-0 z-10",
        // Removed border-b to reduce visual boxing; rely on subtle shadow instead
        "bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80",
        "shadow-sm",
      )}
    >
      <div className="mx-auto max-w-md py-4 sm:max-w-2xl sm:px-6 pr-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center justify-start gap-1 flex-1 min-w-0">
            {/* Back button with visible text label */}
            {path !== "/" ? (
              <button
                type="button"
                onClick={onBack}
                aria-label="Go back to search"
                className={cn(
                  "min-h-11 pl-4 -ml-2 rounded-md",
                  "flex items-center gap-0.5",
                  "text-muted-foreground font-medium text-sm",
                  "transition-colors motion-reduce:transition-none",
                  "hover:bg-muted hover:text-foreground active:bg-muted/70",
                  "focus-visible:outline-none focus-visible:ring-2",
                  "focus-visible:ring-primary focus-visible:ring-offset-2",
                )}
              >
                <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
                <span className="hidden sm:inline">Back</span>
              </button>
            ) : (
              // Placeholder reserves height + width, but isn't focusable
              <div aria-hidden="true" className="min-h-11" />
            )}
            <h1 className={cn("font-semibold text-foreground", headingClass)}>
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-6">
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
            <TextToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
