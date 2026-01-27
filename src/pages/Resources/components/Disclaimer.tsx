import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

export function Disclaimer() {
  const { largeTextMode } = useAccessibility();
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <footer className="mt-12 pt-8 border-t">
      <p
        className={cn("text-muted-foreground text-center italic", captionClass)}
      >
        Not legal advice. Resources are provided for informational purposes.
      </p>
    </footer>
  );
}
