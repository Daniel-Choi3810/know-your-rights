import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Type as TypeIcon } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

interface HeaderProps {
  title: string;
  onBack: () => void;
}

export function Header({ title, onBack }: HeaderProps) {
  const { largeTextMode, toggleLargeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("heading", largeTextMode);

  return (
    <header
      className={cn(
        "sticky top-0 z-10",
        "bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80",
        "shadow-sm",
      )}
    >
      <div className="mx-auto max-w-md px-4 py-2 sm:max-w-2xl sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1 flex-1 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className={cn(
                "p-1.5 -ml-1.5 rounded-md shrink-0",
                "transition-colors motion-reduce:transition-none",
                "hover:bg-muted active:bg-muted/70",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
              )}
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <h2
              className={cn(
                "font-semibold text-foreground truncate",
                headingClass,
              )}
            >
              {title}
            </h2>
          </div>

          <div className="flex gap-2 items-center shrink-0">
            <Badge
              variant="outline"
              className="text-xs font-medium rounded-md text-muted-foreground border-gray-300"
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
                "rounded-md p-1.5",
                "transition-colors motion-reduce:transition-none",
                "hover:bg-muted active:bg-muted/70",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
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
