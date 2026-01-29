import { Shield } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import type { RightItem } from "../constants";

interface RightsListProps {
  rights: readonly RightItem[];
}

export function RightsList({ rights }: RightsListProps) {
  const { largeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("title", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <section className="mb-12">
      {/* <h2
        className={cn(
          "font-bold text-foreground mb-4 flex items-center gap-2",
          headingClass,
        )}
      >
        <Shield className="h-6 w-6 text-primary" aria-hidden="true" />
        Main Rights
      </h2> */}

      <div className="space-y-4">
        {rights.map((right) => (
          <div
            key={right.title}
            className="border-b-2  border-gray-300 pb-4 last:border-b-0"
          >
            <h3 className={cn("font-semibold text-foreground", bodyClass)}>
              {right.title}
            </h3>
            <p className={cn("text-muted-foreground mt-1", captionClass)}>
              {right.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
