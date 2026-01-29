import { PageLayout } from "@/components/Layout/PageLayout";
import { SecondaryPageHeader } from "@/components/SecondaryPageHeader";
import { GhostBackButton } from "@/components/GhostBackButton";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";

import {
  InfoSection,
  SourcesSection,
  FeedbackSection,
  EmergencyNotice,
} from "./components";
import { INFO_SECTIONS } from "./constants";
import { useBackNavigate } from "@/lib/hooks/useBackNavigate";
import { ROUTES } from "@/lib/routes";

export default function AboutPage() {
  const handleBack = useBackNavigate(ROUTES.rights);
  const t = useT();
  const bodyClass = getTextSizeClass("body");

  return (
    <PageLayout>
      <main className="mx-auto max-w-md px-4 pt-0 pb-8 sm:max-w-2xl sm:px-6">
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
      </main>
    </PageLayout>
  );
}
