import { Mail } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";
import { CONTACT_EMAIL } from "../constants";

export function FeedbackSection() {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const titleClass = getTextSizeClass("title", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <section className="mb-6">
      <h2 className={cn("font-bold text-muted-foreground mb-2", titleClass)}>
        {t("about.feedbackTitle")}
      </h2>

      {/* Distinct card styling for actionable section */}
      <Card
        className={cn(
          "border border-primary/20 shadow-sm p-5",
          "bg-primary/5"
        )}
      >
        <div className="space-y-3">
          <p className={cn("text-muted-foreground leading-relaxed", bodyClass)}>
            {t("about.feedbackBody")}
          </p>

          <div className="pt-1">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={cn(
                "inline-flex items-center justify-center gap-2",
                "w-full sm:w-auto",
                "min-h-11 px-5 py-2.5 rounded-lg",
                "bg-primary text-primary-foreground",
                "font-medium",
                "transition-colors motion-reduce:transition-none",
                "hover:bg-primary/90",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                bodyClass
              )}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {t("about.emailUs")}
            </a>
          </div>
        </div>
      </Card>
    </section>
  );
}
