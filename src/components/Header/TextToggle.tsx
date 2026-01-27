import { useAccessibility } from "@/context/AccessibilityContext";
import { cn } from "@/lib/utils";

export function TextToggle() {
  const { largeTextMode, toggleLargeTextMode } = useAccessibility();
  return (
    <div className="flex items-center gap-2">
      {/* <span className="text-sm font-medium">Text size</span> */}

      <div
        role="group"
        aria-label="Text size"
        className="h-8 inline-flex items-center rounded-full border border-border bg-background"
      >
        <button
          type="button"
          aria-pressed={!largeTextMode}
          aria-label="Normal text size"
          onClick={() => largeTextMode && toggleLargeTextMode()}
          className={cn(
            // keep global min height/width (44px) from CSS
            "rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            // layout for centering the inner pill
            "flex items-center justify-center",
            // optional: remove default bg so only inner pill shows
            "bg-transparent border-0 p-0",
          )}
        >
          <div
            className={cn(
              // VISUAL pill size (thin)
              "h-7 px-3 text-xs font-semibold rounded-full",
              "flex items-center justify-center",
              "transition-colors motion-reduce:transition-none",
              !largeTextMode
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted",
            )}
            aria-hidden="true"
          >
            A
          </div>
        </button>

        <button
          type="button"
          aria-pressed={largeTextMode}
          aria-label="Normal text size"
          onClick={() => !largeTextMode && toggleLargeTextMode()}
          className={cn(
            // keep global min height/width (44px) from CSS
            "rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            // layout for centering the inner pill
            "flex items-center justify-center",
            // optional: remove default bg so only inner pill shows
            "bg-transparent border-0 p-0",
          )}
        >
          <div
            className={cn(
              // VISUAL pill size (thin)
              "h-7 px-3 text-xs font-semibold rounded-full",
              "flex items-center justify-center",
              "transition-colors motion-reduce:transition-none",
              largeTextMode
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted",
            )}
            aria-hidden="true"
          >
            A+
          </div>
        </button>
      </div>
    </div>
  );
}
