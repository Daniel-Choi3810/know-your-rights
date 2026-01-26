import { Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

interface RightsSectionProps {
  rights: string[];
}

export function RightsSection({ rights }: RightsSectionProps) {
  const { largeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("heading", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <section className="mb-10">
      <h2
        className={cn(
          "font-semibold text-foreground mb-4 flex items-center gap-2",
          headingClass
        )}
      >
        <Shield className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
        Know your rights
      </h2>

      <Card className="p-4 border border-border/50 bg-card">
        <ul className="space-y-2">
          {rights.map((right, idx) => (
            <li
              key={idx}
              className={cn(
                "flex gap-3 text-foreground leading-relaxed",
                bodyClass
              )}
            >
              <span className="text-primary font-bold shrink-0">•</span>
              <span>{right}</span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
