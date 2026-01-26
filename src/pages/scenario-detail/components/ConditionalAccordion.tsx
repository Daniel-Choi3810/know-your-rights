import { Lightbulb } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import type { ConditionalItem } from "../types";

interface ConditionalAccordionProps {
  conditionals: ConditionalItem[];
}

export function ConditionalAccordion({
  conditionals,
}: ConditionalAccordionProps) {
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
        <Lightbulb className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
        If this happens…
      </h2>

      <Accordion type="single" collapsible className="space-y-2">
        {conditionals.map((conditional, idx) => (
          <AccordionItem
            key={idx}
            value={`item-${idx}`}
            className={cn(
              "border border-border/50 rounded-lg overflow-hidden bg-card",
              "last:border-b"
            )}
          >
            <AccordionTrigger
              className={cn(
                "px-4 py-2.5",
                "font-semibold text-foreground",
                "transition-colors motion-reduce:transition-none",
                "hover:bg-muted/40",
                "data-[state=open]:bg-muted/30",
                bodyClass
              )}
            >
              {conditional.heading}
            </AccordionTrigger>

            <AccordionContent
              className={cn(
                "px-4 py-4",
                "border-t border-border/50 bg-muted/10"
              )}
            >
              <ul className="space-y-2">
                {conditional.steps.map((step, stepIdx) => (
                  <li
                    key={stepIdx}
                    className={cn(
                      "flex gap-3 text-foreground leading-relaxed",
                      bodyClass
                    )}
                  >
                    <span className="text-primary font-bold shrink-0">
                      {stepIdx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
