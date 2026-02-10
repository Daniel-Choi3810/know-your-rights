import { useRoute } from "preact-iso";
import { useEffect, useMemo, useState } from "preact/hooks";

import { PageLayout } from "@/components/Layout/PageLayout";
import { SecondaryPageHeader } from "@/components/SecondaryPageHeader";
import { useLanguage } from "@/context/LanguageContext";
import { useBackNavigate } from "@/lib/hooks/useBackNavigate";
import { useSituations } from "@/lib/hooks/useContent";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { useTTS } from "@/lib/hooks/useTTS";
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

  const situationId = params.id ?? "";

  const resolved = useMemo(
    () => resolveSituation(situations, situationId, lang),
    [situations, situationId, lang],
  );

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copiedScript, setCopiedScript] = useState<string | null>(null);
  const { speakingId, speak, stop, isSupported: ttsSupported } = useTTS();

  // Reset checklist and stop speech when situation (or alias) changes
  useEffect(() => {
    setCheckedItems({});
    stop();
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

  const handleCopyScript = async (script: string) => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(script);
        copied = true;
      }
    } catch {
      // Clipboard API unavailable or denied
    }
    if (!copied) {
      const ta = document.createElement("textarea");
      ta.value = script;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); copied = true; } catch { /* noop */ }
      document.body.removeChild(ta);
    }
    if (copied) setCopiedScript(script);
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
            speakingId={speakingId}
            onSpeak={speak}
            onStopSpeaking={stop}
            ttsSupported={ttsSupported}
          />
          <RememberCard reminders={situation.remember?.items ?? []} />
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
