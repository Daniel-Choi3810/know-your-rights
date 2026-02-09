import { useT } from "@/lib/i18n";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { ChevronLeftIcon } from "lucide-react";
import { DirectionalIcon } from "./DirectionalIcon";

interface GhostBackButtonProps {
  onBack: () => void;
}

/**
 * Ghost back button for bottom of secondary pages.
 * Minimal styling, full width, easy to tap.
 */
export function GhostBackButton({ onBack }: GhostBackButtonProps) {
  const t = useT();
  const captionClass = getTextSizeClass("caption");

  return (
    <button
      type="button"
      onClick={onBack}
      className={cn(
        "w-full min-h-11 mt-6",
        "flex items-center justify-center gap-1",
        "text-muted-foreground font-medium",
        "rounded-md",
        "transition-colors motion-reduce:transition-none",
        "active:bg-muted/50",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-primary focus-visible:ring-offset-2",
        captionClass,
      )}
    >
      <DirectionalIcon icon={ChevronLeftIcon} className="h-4 w-4" />
      <span>{t("nav.back")}</span>
    </button>
  );
}
