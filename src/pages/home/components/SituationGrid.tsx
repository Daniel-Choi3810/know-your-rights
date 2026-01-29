import { Button } from "@/components/ui/button";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";
import { SituationButton, type Situation } from "./SituationButton";
import { ArrowDown } from "lucide-react";

interface SituationGridProps {
  situations: readonly Situation[];
  onSituationSelect: (id: string) => void;
  onViewAll: () => void;
}

export function SituationGrid({
  situations,
  onSituationSelect,
  onViewAll,
}: SituationGridProps) {
  const { largeTextMode } = useAccessibility();
  const t = useT();

  const headingClass = getTextSizeClass("heading", largeTextMode);
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <section aria-labelledby="situations-heading">
      <div className="flex-col">
        <h2
          id="situations-heading"
          className={cn("font-semibold text-foreground ", headingClass)}
        >
          {t("home.heading")}
        </h2>
        <div
          className={cn(
            "text-muted-foreground/70",
            "flex items-center mt-1 space-x-1 mb-2",
            captionClass,
          )}
        >
          <p>{t("home.subheading")}</p>
          <ArrowDown width="20px" />
        </div>
      </div>

      <div className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {situations.map((situation) => (
          <SituationButton
            key={situation.id}
            situation={situation}
            onNavigate={onSituationSelect}
          />
        ))}
      </div>

      <Button
        type="button"
        variant="ghost"
        onClick={onViewAll}
        className="w-full mt-4 justify-center py-3 font-medium text-primary hover:bg-muted/50"
      >
        {t("home.viewAll")}
      </Button>
    </section>
  );
}
