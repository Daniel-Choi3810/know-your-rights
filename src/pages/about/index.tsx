import { GhostBackButton } from "@/components/GhostBackButton";
import { PageLayout } from "@/components/Layout/PageLayout";
import { SecondaryPageHeader } from "@/components/SecondaryPageHeader";
import { useT } from "@/lib/i18n";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

import { useBackNavigate } from "@/lib/hooks/useBackNavigate";
import { ROUTES } from "@/lib/routes";
import {
  EmergencyNotice,
  FeedbackSection,
  InfoSection,
  SourcesSection,
} from "./components";
import { INFO_SECTIONS } from "./constants";

export default function AboutPage() {
  const handleBack = useBackNavigate(ROUTES.rights);
  const t = useT();
  const bodyClass = getTextSizeClass("body");

  return (
    <PageLayout>
      <main className="mx-auto max-w-md px-6 pt-0 pb-8 sm:max-w-2xl sm:px-6">
        <SecondaryPageHeader title={t("about.title")} onBack={handleBack} />

        <p className={cn("text-muted-foreground mb-6", bodyClass)}>
          {t("about.tagline")}
        </p>

        {INFO_SECTIONS.map((section, index) => (
          <InfoSection
            key={section.titleKey}
            section={section}
            isFirst={index === 0}
          />
        ))}

        <SourcesSection />
        <FeedbackSection />
        <EmergencyNotice />
        <GhostBackButton onBack={handleBack} />
        {/* ✅ Spacer so last card can slide under the fade / bottom nav area */}
        <div className="h-[calc(4rem+env(safe-area-inset-bottom)+24px)]" />

        {/* ✅ Sticky fade that creates the “cutoff” cue */}
        <div className="pointer-events-none sticky bottom-0 h-24 bg-linear-to-t from-background to-transparent" />
      </main>
    </PageLayout>
  );
}
