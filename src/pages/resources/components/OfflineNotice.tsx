import { Info } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";

export function OfflineNotice() {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <div
      className={cn(
        "mb-8 flex items-center gap-3 p-3 rounded-md",
        "border border-border/70 bg-muted/40",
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
