import { PageLayout } from "@/components/Layout/PageLayout";
import { Header } from "@/components/Header";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

import { RightsList, WarrantGrid, RememberCard } from "./components";
import { CORE_RIGHTS, SEARCHES_AND_WARRANTS, REMINDERS } from "./constants";

export default function QuickRightsPage() {
  const { largeTextMode } = useAccessibility();
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <PageLayout>
      <Header title="Quick Rights" />

      <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-24">
        <p className={cn("text-muted-foreground mb-8", captionClass)}>
          These rights apply nationwide in most situations. Know them.
        </p>

        <RightsList rights={CORE_RIGHTS} />
        <WarrantGrid items={SEARCHES_AND_WARRANTS} />
        <RememberCard reminders={REMINDERS} />
      </main>
    </PageLayout>
  );
}
