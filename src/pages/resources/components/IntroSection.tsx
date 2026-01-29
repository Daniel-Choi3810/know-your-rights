import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";

export function IntroSection() {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const titleClass = getTextSizeClass("title", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <section className="mb-8">
      <h2 className={cn("font-bold text-foreground mb-2", titleClass)}>
        {t("resources.intro.title")}
      </h2>
      <p className={cn("text-muted-foreground", bodyClass)}>
        {t("resources.intro.body")}
      </p>
    </section>
  );
}
