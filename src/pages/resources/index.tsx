import { PageLayout } from "@/components/Layout/PageLayout";
import { SecondaryPageHeader } from "@/components/SecondaryPageHeader";
import { GhostBackButton } from "@/components/GhostBackButton";
import { useT } from "@/lib/i18n";

import {
  IntroSection,
  OfflineNotice,
  ResourceSection,
  Disclaimer,
} from "./components";
import { RESOURCE_SECTIONS } from "./constants";
import { useBackNavigate } from "@/lib/hooks/useBackNavigate";
import { ROUTES } from "@/lib/routes";

export default function ResourcesPage() {
  const handleBack = useBackNavigate(ROUTES.rights);
  const t = useT();

  return (
    <PageLayout>
      <main className="mx-auto max-w-md px-4 pt-0 pb-8 sm:max-w-2xl sm:px-6">
        <SecondaryPageHeader title={t("resources.title")} onBack={handleBack} />

        <OfflineNotice />

        {RESOURCE_SECTIONS.map((section) => (
          <ResourceSection key={section.id} section={section} />
        ))}

        <Disclaimer />
        <GhostBackButton onBack={handleBack} />
      </main>
    </PageLayout>
  );
}
