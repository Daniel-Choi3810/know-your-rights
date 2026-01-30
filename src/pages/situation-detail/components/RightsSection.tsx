import { AccordionItem } from "@/components/Accordion";
import { useT } from "@/lib/i18n";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { Shield } from "lucide-react";

interface RightsSectionProps {
  rights: string[];
}

export function RightsSection({ rights }: RightsSectionProps) {
  const t = useT();
  const captionClass = getTextSizeClass("caption");

  return (
    <section className="mb-6 mt-8">
      {/* Section header to distinguish from conditionals */}
      <h3
        className={cn(
          "text-xs uppercase tracking-wide text-muted-foreground/70 mb-2 ml-1",
        )}
      >
        {t("detail.rightsReference")}
      </h3>

      <AccordionItem
        trigger={
          <span
            className={cn(
              "font-medium text-muted-foreground flex items-center gap-2",
              captionClass,
            )}
          >
            <Shield
              className="h-4 w-4 text-primary/50 shrink-0"
              aria-hidden="true"
            />
            {t("detail.knowYourRights")}
          </span>
        }
        className="rounded-lg border border-border/50 bg-muted/10 shadow-sm shadow-gray-200"
        triggerClassName="px-4 py-3 bg-card rounded-lg"
        triggerOpenClassName="border-b border-border/20 rounded-b-none"
        contentClassName="px-4 py-3"
      >
        <ul className="space-y-1.5">
          {rights.map((right, idx) => (
            <li
              key={idx}
              className={cn(
                "flex gap-2 text-muted-foreground/80 leading-relaxed",
                captionClass,
              )}
            >
              <span className="text-primary/40 shrink-0">•</span>
              <span>{right}</span>
            </li>
          ))}
        </ul>
      </AccordionItem>
    </section>
  );
}
