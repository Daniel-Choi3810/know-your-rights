import { Badge } from "@/components/ui/badge";
import { ChevronLeft as ChevronLeftIcon } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { TextToggle } from "@/components/Header/TextToggle";

interface HeaderProps {
  title: string;
  onBack: () => void;
}

export function Header({ title, onBack }: HeaderProps) {
  const { largeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("heading", largeTextMode);

  return (
    <header
      className={cn(
        "sticky top-0 z-10",
        "bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80",
        "shadow-sm",
      )}
    >
      <div className="mx-auto max-w-md px-4 py-2 sm:max-w-2xl sm:pr-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center justify-start gap-1 flex-1 min-w-0">
            {/* Back button with visible text label */}
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back to search"
              className={cn(
                "min-h-11 px-2 -ml-2 rounded-md shrink-0",
                "flex items-center gap-0.5",
                "text-muted-foreground font-medium text-sm",
                "transition-colors motion-reduce:transition-none",
                "hover:bg-muted hover:text-foreground active:bg-muted/70",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
              )}
            >
              <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
              <span>Back</span>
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

          <div className="flex gap-6 items-center shrink-0">
            <Badge
              variant="outline"
              className="text-xs font-medium rounded-md text-muted-foreground border-border/50"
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
