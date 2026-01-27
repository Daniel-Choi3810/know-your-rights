import { Phone } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

export function EmergencyNotice() {
  const { largeTextMode } = useAccessibility();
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
          If you are in immediate danger, call emergency services (911 in the
          US) immediately.
        </p>
      </div>
    </section>
  );
}
