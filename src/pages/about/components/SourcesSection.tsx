import { Card } from "@/components/ui/card";
import { useAccessibility } from "@/context/AccessibilityContext";
import { useT } from "@/lib/i18n";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";
import { useAbout } from "@/lib/hooks/useContent";

export function SourcesSection() {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const about = useAbout();
  const titleClass = getTextSizeClass("title", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <section className="mb-6">
      <h2 className={cn("font-bold text-muted-foreground mb-2", titleClass)}>
        {t("about.sourcesTitle")}
      </h2>

      <Card className="border border-border/50 shadow-sm p-5">
        <div className="space-y-4">
          <div>
            <p
              className={cn(
                "text-muted-foreground font-medium mb-2 italic",
                captionClass,
              )}
            >
              {t("about.lastReviewed")}
            </p>
            <p className={cn("text-foreground", bodyClass)}>
              {t("about.reviewedDate")}
            </p>
          </div>

          <div>
            <p
              className={cn(
                "text-muted-foreground font-medium mb-3 italic",
                captionClass,
              )}
            >
              {t("about.sourcedFrom")}
            </p>
            <ul className={cn("space-y-2", bodyClass)}>
              {about.sources.map((source) => (
                <li key={source.name}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-1.5",
                      "text-primary",
                      "transition-colors motion-reduce:transition-none",
                      "hover:text-primary/80 hover:underline",
                      "focus-visible:outline-none focus-visible:ring-2",
                      "focus-visible:ring-primary focus-visible:ring-offset-2",
                      "rounded-sm",
                    )}
                  >
                    {source.name}
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </section>
  );
}
