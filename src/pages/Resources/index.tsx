import { PageLayout } from "@/components/Layout/PageLayout";
import { Header } from "@/components/Header";

import {
  IntroSection,
  OfflineNotice,
  ResourceSection,
  Disclaimer,
} from "./components";
import { RESOURCE_SECTIONS } from "./constants";

export default function ResourcesPage() {
  return (
    <PageLayout>
      <Header title="Resources" />

      <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-24">
        <IntroSection />
        <OfflineNotice />

        {RESOURCE_SECTIONS.map((section) => (
          <ResourceSection key={section.id} section={section} />
        ))}

        <Disclaimer />
      </main>
    </PageLayout>
  );
}
