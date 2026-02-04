import { useRoute } from "preact-iso";
import { useEffect, useMemo, useState } from "preact/hooks";

import { PageLayout } from "@/components/Layout/PageLayout";
import { SecondaryPageHeader } from "@/components/SecondaryPageHeader";
import { useLanguage } from "@/context/LanguageContext";
import { useBackNavigate } from "@/lib/hooks/useBackNavigate";
import { useRights, useSituations } from "@/lib/hooks/useContent";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { useT } from "@/lib/i18n";
import { ROUTES } from "@/lib/routes";
import { RememberCard } from "@/pages/rights/components/RememberCard";
import { NotFoundPage } from "../_404";
import { buildInlineFlow } from "./buildInlineFlow";
import { ActionButtons, Checklist } from "./components";
import { resolveSituation } from "./resolveSituation";

export function SituationDetailPage() {
  const { params } = useRoute();
  const { go } = useNavigate();
  const { lang } = useLanguage();

  const t = useT();
  const handleBack = useBackNavigate();
  const situations = useSituations();
  const { reminders } = useRights(); // TODO: Update this for specific situation detail reminders

  const situationId = params.id ?? "";

  const resolved = useMemo(
    () => resolveSituation(situations, situationId, lang),
    [situations, situationId, lang],
  );

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copiedScript, setCopiedScript] = useState<string | null>(null);

  // Reset checklist when situation (or alias) changes
  useEffect(() => {
    setCheckedItems({});
  }, [situationId]);

  // Clear copied state after delay
  useEffect(() => {
    if (!copiedScript) return;
    const timer = setTimeout(() => setCopiedScript(null), 2000);
    return () => clearTimeout(timer);
  }, [copiedScript]);

  if (!resolved) {
    return <NotFoundPage />;
  }

  const { situation, title } = resolved;

  // Build the inline flow: steps + inline scripts + inline conditionals
  const flowSteps = useMemo(
    () => buildInlineFlow(situation.checklist),
    [situation.checklist],
  );

  const handleToggleChecklistItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopyScript = (script: string) => {
    try {
      navigator.clipboard?.writeText(script);
    } catch {
      // Clipboard API not available
    }
    setCopiedScript(script);
  };

  const handleMoreDetails = () => {
    go(ROUTES.resources);
  };

  const handleEmergencyChecklist = () => {
    go(ROUTES.rights);
  };

  return (
    <PageLayout>
      <div className="min-h-screen bg-background text-foreground font-sans">
        <main className="mx-auto max-w-md px-6 sm:max-w-2xl sm:px-6 pb-12">
          <SecondaryPageHeader title={t("detail.header")} onBack={handleBack} />
          <Checklist
            steps={flowSteps}
            checkedItems={checkedItems}
            onToggle={handleToggleChecklistItem}
            situationId={situationId}
            situationTitle={title}
            copiedScript={copiedScript}
            onCopy={handleCopyScript}
          />
          <RememberCard reminders={reminders} />
          <ActionButtons
            onMoreDetails={handleMoreDetails}
            onEmergencyChecklist={handleEmergencyChecklist}
            onBack={handleBack}
          />
        </main>
      </div>
    </PageLayout>
  );
}
