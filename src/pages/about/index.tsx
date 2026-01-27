import { PageLayout } from "@/components/Layout/PageLayout";
import { Header } from "@/components/Header";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

import {
  InfoSection,
  SourcesSection,
  FeedbackSection,
  EmergencyNotice,
} from "./components";
import { INFO_SECTIONS } from "./constants";

export default function AboutPage() {
  const { largeTextMode } = useAccessibility();
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <PageLayout>
      <Header title="About" />

      <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-24">
        <p className={cn("text-muted-foreground mb-6", bodyClass)}>
          Offline, private, educational.
        </p>

        {INFO_SECTIONS.map((section, index) => (
          <InfoSection
            key={section.title}
            section={section}
            isFirst={index === 0}
          />
        ))}

        <SourcesSection />
        <FeedbackSection />
        <EmergencyNotice />
      </main>
    </PageLayout>
  );
}
