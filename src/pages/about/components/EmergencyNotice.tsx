import { Phone } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";

export function EmergencyNotice() {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <section className="mb-8 pt-6 border-t border-gray-300">
      <div className={cn("flex gap-3 items-center", "p-4")}>
        <Phone
          className="h-5 w-5 text-destructive shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p
          className={cn(
            "text-foreground leading-relaxed font-medium",
            bodyClass,
          )}
        >
          {t("about.emergencyNotice")}
        </p>
      </div>
    </section>
  );
}
