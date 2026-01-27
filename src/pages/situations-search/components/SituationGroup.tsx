import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import type {
  SituationContext,
  SituationData,
} from "../../situation-detail/types";
import { SITUATION_CONTEXTS } from "../../situation-detail/types";
import { CONTEXT_ICONS, SITUATION_ID_BY_TITLE } from "../constants";
import { SituationCard } from "./SituationCard";

interface SituationGroupProps {
  context: SituationContext;
  situations: SituationData[];
  onSituationSelect: (id: string) => void;
}

export function SituationGroup({
  context,
  situations: situations,
  onSituationSelect,
}: SituationGroupProps) {
  const { largeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("title", largeTextMode);

  const Icon = CONTEXT_ICONS[context];
  const contextLabel = SITUATION_CONTEXTS[context];

  return (
    <section>
      <h3
        className={cn(
          "text-muted-foreground mb-4 flex items-center gap-2",
          headingClass,
        )}
      >
        <span className="text-primary">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        {contextLabel}
      </h3>

      <div className="space-y-2">
        {situations.map((situation) => {
          const situationId = SITUATION_ID_BY_TITLE[situation.title] ?? "";
          return (
            <SituationCard
              key={situationId}
              title={situation.title}
              preview={situation.checklist[0] ?? ""}
              onClick={() => onSituationSelect(situationId)}
            />
          );
        })}
      </div>
    </section>
  );
}
