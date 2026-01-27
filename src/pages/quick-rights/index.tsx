import { PageLayout } from "@/components/Layout/PageLayout";
import { Header } from "@/components/Header/Header";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

import { RightsList, WarrantGrid, RememberCard } from "./components";
import { CORE_RIGHTS, SEARCHES_AND_WARRANTS, REMINDERS } from "./constants";
import { BackButton } from "@/components/BackButton";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { useHomeNavigate } from "@/lib/hooks/useHomeNavigate";

export default function QuickRightsPage() {
  const { largeTextMode } = useAccessibility();
  const captionClass = getTextSizeClass("caption", largeTextMode);

  const handleHome = useHomeNavigate();

  return (
    <PageLayout>
      <Header title="Key rights (U.S.)" onBack={handleHome} />

      <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-24">
        <p className={cn("text-muted-foreground mb-8", captionClass)}>
          These basic rights often apply nationwide in the United States. For
          step-by-step guidance, pick a situation from the Search tab.
        </p>

        <RightsList rights={CORE_RIGHTS} />
        <WarrantGrid items={SEARCHES_AND_WARRANTS} />
        <RememberCard reminders={REMINDERS} />
        <BackButton onBack={handleHome} />
      </main>
    </PageLayout>
  );
}
