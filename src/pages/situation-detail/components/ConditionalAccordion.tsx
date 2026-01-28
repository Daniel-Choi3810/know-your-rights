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
    <section className="mb-6">
      <h2
        className={cn(
          "font-medium text-muted-foreground mb-3 flex items-center gap-2",
          headingClass,
        )}
      >
        <Lightbulb
          className="h-5 w-5 text-primary/70 shrink-0"
          aria-hidden="true"
        />
        If this happens…
      </h2>

      <Accordion type="single" collapsible className="space-y-1.5">
        {conditionals.map((conditional, idx) => (
          <AccordionItem
            key={idx}
            value={`item-${idx}`}
            className={cn(
              "border border-border/30 rounded-md overflow-hidden bg-card shadow-sm shadow-gray-300",
              "last:border-b",
            )}
          >
            <AccordionTrigger
              className={cn(
                "px-3 py-2",
                "flex",
                "items-center",
                "font-normal text-foreground",
                "transition-colors motion-reduce:transition-none",
                "hover:bg-muted/30 hover:no-underline",
                "data-[state=open]:bg-primary/5 data-[state=open]:font-medium data-[state=open]:text-primary",
                bodyClass,
              )}
            >
              {conditional.heading}
            </AccordionTrigger>

            <AccordionContent
              className={cn(
                "px-3 pt-3 pb-4",
                "border-t border-border/30 bg-muted/5",
              )}
            >
              <ul className="space-y-2">
                {conditional.steps.map((step, stepIdx) => (
                  <li
                    key={stepIdx}
                    className={cn(
                      "flex gap-3 text-foreground leading-relaxed",
                      bodyClass,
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
