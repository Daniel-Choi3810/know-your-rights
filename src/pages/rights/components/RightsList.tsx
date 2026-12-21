import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import type { RightItem } from "@/lib/content";
import { AmendmentsBadge } from "./AmendmentsBadge";

interface RightsListProps {
  rights: readonly RightItem[];
}

export function RightsList({ rights }: RightsListProps) {
  const { largeTextMode } = useAccessibility();
  const bodyClass = getTextSizeClass("body", largeTextMode);
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <section className="mb-12">
      <div className="space-y-4">
        {rights.map((right) => (
          <div
            key={right.title}
            className="flex flex-col border-b-2  border-gray-300 pb-4 last:border-b-0"
          >
            <h3 className={cn("font-semibold text-foreground", bodyClass)}>
              {right.title}
            </h3>
            <AmendmentsBadge
              amendments={right.amendments}
              className="my-2 shrink-0"
            />
            <p className={cn("text-muted-foreground", captionClass)}>
              {right.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
