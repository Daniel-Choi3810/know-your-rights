import { Card } from "@/components/ui/card";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";
import type { InfoSectionData } from "../constants";

interface InfoSectionProps {
  section: InfoSectionData;
  /** First section gets more prominent header styling */
  isFirst?: boolean;
}

export function InfoSection({ section, isFirst = false }: InfoSectionProps) {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const headingClass = getTextSizeClass("heading", largeTextMode);
  const titleClass = getTextSizeClass("title", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  const Icon = section.icon;
  const isMuted = section.variant === "muted";

  return (
    <section className="mb-6">
      <h2
        className={cn(
          "font-bold mb-2",
          isFirst
            ? cn("text-primary", headingClass)
            : cn("text-muted-foreground", titleClass)
        )}
      >
        {t(section.titleKey)}
      </h2>

      <Card
        className={cn(
          "border border-border/50 shadow-sm p-5 space-y-3",
          isMuted && "bg-muted/30"
        )}
      >
        {section.items.map((item) => (
          <div key={item.textKey} className="flex gap-3 items-start">
            <Icon
              className={cn(
                "h-5 w-5 shrink-0 mt-0.5",
                isMuted ? "text-muted-foreground" : "text-primary"
              )}
              aria-hidden="true"
            />
            <p className={cn("text-foreground leading-relaxed", bodyClass)}>
              {t(item.textKey)}
            </p>
          </div>
        ))}
      </Card>
    </section>
  );
}
