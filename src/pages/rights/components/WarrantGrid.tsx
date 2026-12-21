import { Card } from "@/components/ui/card";
import { useAccessibility } from "@/context/AccessibilityContext";
import { useT } from "@/lib/i18n";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { Lock } from "lucide-react";
import type { RightItem } from "@/lib/content";
import { AmendmentsBadge } from "./AmendmentsBadge";

interface WarrantGridProps {
  items: readonly RightItem[];
}

export function WarrantGrid({ items }: WarrantGridProps) {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const headingClass = getTextSizeClass("title", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <section className="mb-12">
      <h2
        className={cn(
          "font-bold text-foreground mb-4 flex items-center gap-2",
          headingClass,
        )}
      >
        <Lock className="h-6 w-6 text-primary" aria-hidden="true" />
        {t("rights.searchesWarrants")}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <Card
            key={item.title}
            className={cn(
              "p-4 border border-border/50 bg-card/50",
              "transition-colors motion-reduce:transition-none",
              "hover:bg-card/70",
            )}
          >
            <div className="space-y-0.5">
              <h3 className={cn("font-semibold text-foreground", bodyClass)}>
                {item.title}
              </h3>
              <AmendmentsBadge
                amendments={item.amendments}
                className="my-2 shrink-0"
              />
              <p className={cn("text-muted-foreground", captionClass)}>
                {item.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
