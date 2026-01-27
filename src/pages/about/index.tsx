import { PageLayout } from "@/components/Layout/PageLayout";
import { Header } from "@/components/Header/Header";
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
import { useHomeNavigate } from "@/lib/hooks/useHomeNavigate";
import { BackButton } from "@/components/BackButton";

export default function AboutPage() {
  const handleHome = useHomeNavigate();
  const { largeTextMode } = useAccessibility();
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <PageLayout>
      <Header title="About" onBack={handleHome} />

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
        <BackButton onBack={handleHome} />
      </main>
    </PageLayout>
  );
}
