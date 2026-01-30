import { useAccessibility } from "@/context/AccessibilityContext";
import { useT } from "@/lib/i18n";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";

export function OfflineNotice() {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <div
      className={cn(
        "mb-4 flex items-center gap-3 p-3 rounded-md",
        "border border-gray-300 bg-muted/80",
      )}
    >
      <Info
        className="h-5 w-5 text-muted-foreground shrink-0"
        aria-hidden="true"
      />
      <p className={cn("text-muted-foreground", captionClass)}>
        {t("resources.offlineNotice")}
      </p>
    </div>
  );
}
