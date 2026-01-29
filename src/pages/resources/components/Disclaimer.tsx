import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";

export function Disclaimer() {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <footer className="mt-12 pt-8 border-t">
      <p
        className={cn("text-muted-foreground text-center italic", captionClass)}
      >
        {t("resources.disclaimer")}
      </p>
    </footer>
  );
}
