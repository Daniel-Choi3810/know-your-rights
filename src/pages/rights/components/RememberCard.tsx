import { Card } from "@/components/ui/card";
import { useAccessibility } from "@/context/AccessibilityContext";
import { useT } from "@/lib/i18n";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle2 } from "lucide-react";

interface RememberCardProps {
  reminders: readonly string[];
}

export function RememberCard({ reminders }: RememberCardProps) {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const headingClass = getTextSizeClass("title", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <section className="mb-4">
      <Card className="p-4 border border-primary/20 bg-primary/5">
        <h3
          className={cn(
            "font-bold text-primary mb-2 flex items-center gap-2",
            headingClass,
          )}
        >
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
          {t("rights.rememberThis")}
        </h3>

        <ul className="space-y-3">
          {reminders.map((reminder) => (
            <li
              key={reminder}
              className={cn("flex gap-3 text-foreground", bodyClass)}
            >
              <CheckCircle2
                className="h-5 w-5 text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{reminder}</span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
