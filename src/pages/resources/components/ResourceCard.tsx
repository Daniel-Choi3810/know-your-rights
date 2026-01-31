import { Card } from "@/components/ui/card";
import { useAccessibility } from "@/context/AccessibilityContext";
import { useT } from "@/lib/i18n";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import {
  ExternalLink as ExternalLinkIcon,
  Phone as PhoneIcon,
} from "lucide-react";
import type { ResourceItemData } from "../constants";

interface ResourceCardProps extends ResourceItemData {}

export function ResourceCard({
  name,
  description,
  note,
  phone,
  website,
}: ResourceCardProps) {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const bodyClass = getTextSizeClass("body", largeTextMode);
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <Card
      className={cn(
        "p-4 border border-border/50 bg-card",
        "transition-colors motion-reduce:transition-none",
        "hover:bg-muted/30",
      )}
    >
      {/* Header: Name and optional note */}
      <div className="mb-2 flex-col items-start justify-between gap-3">
        <h3
          className={cn(
            "font-semibold text-foreground leading-snug",
            bodyClass,
          )}
        >
          {name}
        </h3>
        {note && (
          <span
            className={cn(
              "text-muted-foreground whitespace-normal shrink-0 italic",
              captionClass,
            )}
          >
            {note}
          </span>
        )}
      </div>

      {/* Optional description */}
      {description && (
        <p
          className={cn(
            "text-muted-foreground whitespace-normal mb-3",
            captionClass,
          )}
        >
          {description}
        </p>
      )}

      {/* Action buttons - Call is primary, Website is secondary */}
      <div className="flex gap-2 flex-wrap">
        {phone && (
          <a
            href={`tel:${phone}`}
            aria-label={`Call ${name} now`}
            className={cn(
              "inline-flex items-center justify-center gap-2",
              "min-h-11 px-4 rounded-md",
              // Primary filled style for Call button
              "bg-primary text-primary-foreground font-medium",
              "shadow-sm",
              "transition-colors motion-reduce:transition-none",
              "hover:bg-primary/90",
              "focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-primary focus-visible:ring-offset-2",
              captionClass,
            )}
          >
            <PhoneIcon className="h-4 w-4" aria-hidden="true" />
            <span>{t("resources.callNow")}</span>
          </a>
        )}
        {website && (
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${name} website (opens in new tab)`}
            className={cn(
              "inline-flex items-center justify-center gap-2",
              "min-h-11 px-4 rounded-md",
              // Primary filled style for Call button
              "bg-primary text-primary-foreground font-medium",
              "shadow-sm",
              "transition-colors motion-reduce:transition-none",
              "hover:bg-primary/90",
              "focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-primary focus-visible:ring-offset-2",
              captionClass,
            )}
          >
            <ExternalLinkIcon className="h-4 w-4" aria-hidden="true" />
            <span>{t("resources.website")}</span>
          </a>
        )}
      </div>
    </Card>
  );
}
