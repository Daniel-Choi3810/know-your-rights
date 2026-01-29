import {
  Pointer as PointerIcon,
  ChevronRight as ChevronRightIcon,
  ArrowRight,
  ArrowRightCircle,
} from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";

interface RightsCardProps {
  onNavigate: () => void;
}

export function RightsCard({ onNavigate }: RightsCardProps) {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const titleClass = getTextSizeClass("title", largeTextMode);

  return (
    <button
      type="button"
      onClick={onNavigate}
      className={cn(
        "w-full",
        "min-h-16 px-5 py-4",
        "flex items-center justify-between gap",
        "rounded-2xl",
        // Make it feel like a real button (not a card/banner)
        "bg-primary text-primary-foreground",
        "shadow-sm",
        "transition-colors motion-reduce:transition-none",
        "hover:bg-primary/90 active:bg-primary/85",
        // A11y focus ring
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-primary focus-visible:ring-offset-2",
      )}
      aria-label={t("home.rightsCard.title")}
    >
      {/* <div className="flex items-center gap-3"> */}
      {/* <PointerIcon className="h-6 w-6 shrink-0" aria-hidden="true" /> */}
      <span className={cn("font-semibold", titleClass)}>
        {t("home.rightsCard.title")}
      </span>
      {/* </div> */}

      <ArrowRightCircle className="h-10 w-10 shrink-0" aria-hidden="true" />
    </button>
  );
}
