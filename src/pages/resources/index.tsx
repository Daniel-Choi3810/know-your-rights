import { GhostBackButton } from "@/components/GhostBackButton";
import { PageLayout } from "@/components/Layout/PageLayout";
import { SecondaryPageHeader } from "@/components/SecondaryPageHeader";
import { useT } from "@/lib/i18n";

import { useBackNavigate } from "@/lib/hooks/useBackNavigate";
import { useEnrichedResources } from "@/lib/hooks/useEnrichedResources";
import { ROUTES } from "@/lib/routes";
import { Disclaimer, OfflineNotice, ResourceSection } from "./components";

export default function ResourcesPage() {
  const handleBack = useBackNavigate(ROUTES.rights);
  const t = useT();
  const resources = useEnrichedResources();

  return (
    <PageLayout>
      <main className="mx-auto max-w-md px-6 pt-0 pb-8 sm:max-w-2xl sm:px-6">
        <SecondaryPageHeader title={t("resources.title")} onBack={handleBack} />

        <OfflineNotice />

        {resources.map((section) => (
          <ResourceSection key={section.id} section={section} />
        ))}

        <Disclaimer />
        <GhostBackButton onBack={handleBack} />
      </main>
    </PageLayout>
  );
}
