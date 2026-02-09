import { useT } from "@/lib/i18n";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { ChevronLeftIcon } from "lucide-react";
import { DirectionalIcon } from "./DirectionalIcon";

interface SecondaryPageHeaderProps {
  title: string;
  onBack: () => void;
}

/**
 * Sticky header for secondary pages (Resources, About).
 * Shows back button + page title that persists while scrolling.
 */
export function SecondaryPageHeader({
  title,
  onBack,
}: SecondaryPageHeaderProps) {
  const headingClass = getTextSizeClass("heading");
  const t = useT();

  return (
    <div
      className={cn(
        "sticky top-0 z-10",
        "bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80",
        "border-b border-border/30",
        "px-4 py-3 -mx-4 mb-4",
        "sm:px-6 sm:-mx-6",
      )}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label={t("nav.back")}
          className={cn(
            "min-h-11 px-3 -ms-3 rounded-md",
            "flex items-center gap-1",
            "text-muted-foreground font-medium",
            "transition-colors motion-reduce:transition-none",
            "active:bg-muted/70",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-primary focus-visible:ring-offset-2",
          )}
        >
          <DirectionalIcon icon={ChevronLeftIcon} className="h-6 w-6" />
        </button>
        <h1 className={cn("font-semibold text-foreground", headingClass)}>
          {title}
        </h1>
      </div>
    </div>
  );
}
