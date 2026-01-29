import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";
import type { ResourceSectionData } from "../constants";
import { ResourceCard } from "./ResourceCard";

interface ResourceSectionProps {
  section: ResourceSectionData;
}

export function ResourceSection({ section }: ResourceSectionProps) {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const titleClass = getTextSizeClass("title", largeTextMode);
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <section className="mb-10">
      <div className="mb-4">
        <h2 className={cn("font-bold text-foreground mb-1", titleClass)}>
          {t(section.titleKey)}
        </h2>
        <p className={cn("text-muted-foreground", captionClass)}>
          {t(section.helperKey)}
        </p>
      </div>

      <div className="space-y-3">
        {section.items.map((item) => (
          <ResourceCard key={item.name} {...item} />
        ))}
      </div>
    </section>
  );
}
