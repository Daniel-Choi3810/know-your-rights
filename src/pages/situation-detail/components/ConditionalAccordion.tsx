import { useState } from "preact/hooks";
import { Lightbulb } from "lucide-react";
import { AccordionItem } from "@/components/Accordion";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";
import type { ConditionalItem } from "../types";

interface ConditionalAccordionProps {
  conditionals: ConditionalItem[];
}

export function ConditionalAccordion({
  conditionals,
}: ConditionalAccordionProps) {
  const t = useT();
  const headingClass = getTextSizeClass("heading");
  const bodyClass = getTextSizeClass("body");

  // Track which item is open (null = none open)
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (idx: number) => {
    // If clicking the open item, close it; otherwise open the clicked item
    setOpenIndex(openIndex === idx ? null : idx);
  };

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
        {t("detail.conditionalsHeading")}
      </h2>

      <div className="space-y-1.5">
        {conditionals.map((conditional, idx) => (
          <AccordionItem
            key={idx}
            isOpen={openIndex === idx}
            onToggle={() => handleToggle(idx)}
            trigger={
              <span className={cn("font-normal text-foreground", bodyClass)}>
                {conditional.heading}
              </span>
            }
            className="border border-border/30 rounded-md bg-card shadow-sm shadow-gray-300"
            triggerClassName="px-3 py-2 rounded-md"
            triggerOpenClassName="bg-primary/5 font-medium text-primary"
            contentClassName="px-3 pt-3 pb-4 border-t border-border/30 bg-muted/5"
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
          </AccordionItem>
        ))}
      </div>
    </section>
  );
}
