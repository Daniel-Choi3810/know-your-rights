import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

export function IntroSection() {
  const { largeTextMode } = useAccessibility();
  const titleClass = getTextSizeClass("title", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <section className="mb-8">
      <h2 className={cn("font-bold text-foreground mb-2", titleClass)}>
        Outside help & trusted information
      </h2>
      <p className={cn("text-muted-foreground", bodyClass)}>
        These resources connect you to help and information outside this app.
      </p>
    </section>
  );
}
