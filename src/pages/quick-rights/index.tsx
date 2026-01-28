import { PageLayout } from "@/components/Layout/PageLayout";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { BookOpen, Info, ChevronRight } from "lucide-react";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";

import { RightsList, WarrantGrid, RememberCard } from "./components";
import { useRights } from "@/lib/hooks/useContent";

export default function QuickRightsPage() {
  const captionClass = getTextSizeClass("caption");
  const bodyClass = getTextSizeClass("body");
  const { go } = useNavigate();
  const { coreRights, searchesAndWarrants, reminders } = useRights();

  return (
    <PageLayout>
      <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-8">
        <p className={cn("text-muted-foreground mb-8", captionClass)}>
          These rights apply in many U.S. situations.
        </p>

        <RightsList rights={coreRights} />
        <WarrantGrid items={searchesAndWarrants} />
        <RememberCard reminders={reminders} />

        {/* More help section */}
        <section className="mt-10 pt-6 border-t border-border/50">
          <h2
            className={cn(
              "text-muted-foreground font-medium mb-4",
              captionClass,
            )}
          >
            More help
          </h2>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => go(ROUTES.resources)}
              className={cn(
                "w-full min-h-11 px-4 py-3 rounded-lg",
                "flex items-center justify-between gap-3",
                "bg-muted/30 text-foreground shadow-lg border border-gray-200",
                "transition-colors motion-reduce:transition-none",
                "active:bg-muted/50",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                bodyClass,
              )}
            >
              <span className="flex items-center gap-3">
                <BookOpen
                  className="h-5 w-5 text-muted-foreground"
                  aria-hidden="true"
                />
                Resources
              </span>
              <ChevronRight
                className="h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => go(ROUTES.about)}
              className={cn(
                "w-full min-h-11 px-4 py-3 rounded-lg",
                "flex items-center justify-between gap-3",
                "bg-muted/30 text-foreground shadow-lg border border-gray-200",
                "transition-colors motion-reduce:transition-none",
                "active:bg-muted/50",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                bodyClass,
              )}
            >
              <span className="flex items-center gap-3">
                <Info
                  className="h-5 w-5 text-muted-foreground"
                  aria-hidden="true"
                />
                About
              </span>
              <ChevronRight
                className="h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
            </button>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
