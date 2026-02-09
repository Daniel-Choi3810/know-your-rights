import { GhostBackButton } from "@/components/GhostBackButton";
import { PageLayout } from "@/components/Layout/PageLayout";
import { SecondaryPageHeader } from "@/components/SecondaryPageHeader";
import { useT } from "@/lib/i18n";

import { useBackNavigate } from "@/lib/hooks/useBackNavigate";
import { useEnrichedResources } from "@/lib/hooks/useEnrichedResources";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";
import { Disclaimer, OfflineNotice, ResourceSection } from "./components";

export default function ResourcesPage() {
  const handleBack = useBackNavigate(ROUTES.rights);
  const t = useT();
  const { go } = useNavigate();
  const resources = useEnrichedResources();

  return (
    <PageLayout>
      <main className="mx-auto max-w-md px-6 pt-0 pb-8 sm:max-w-2xl sm:px-6">
        <SecondaryPageHeader title={t("resources.title")} onBack={handleBack} />

        <OfflineNotice />

        {resources.map((section) => (
          <ResourceSection key={section.id} section={section} />
        ))}
        <section className="mt-10 rounded-2xl border border-border/50 bg-card p-4">
          <h2 className="text-base font-semibold">
            {t("resources.shareHeader")}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("resources.shareDescription")}
          </p>

          <a
            href="/qr"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 items-center justify-center rounded-xl border border-border/60 bg-background px-4 text-sm font-medium shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            {t("resources.shareLinkText")}
          </a>
        </section>
        <Disclaimer />
        <GhostBackButton onBack={handleBack} />
      </main>
    </PageLayout>
  );
}
