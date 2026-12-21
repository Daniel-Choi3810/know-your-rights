import { useAccessibility } from "@/context/AccessibilityContext";
import { useT } from "@/lib/i18n";
import type { CanonicalSituationId } from "@/lib/scripts";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import {
  AlertCircle as AlertCircleIcon,
  ArrowDown as ArrowDownIcon,
  CheckCircle2 as CheckCircle2Icon,
} from "lucide-react";
import { useState } from "preact/hooks";
import type { InlineFlowStep } from "../types";
import { ConditionalAccordion } from "./ConditionalAccordion";
import { InlineScript } from "./InlineScript";

interface ChecklistProps {
  steps: InlineFlowStep[];
  checkedItems: Record<string, boolean>;
  onToggle: (key: string) => void;
  situationId: string;
  canonicalSituationId: CanonicalSituationId;
  situationTitle: string;
  copiedScript: string | null;
  onCopy: (script: string) => void;
  speakingId: string | null;
  onSpeak: (id: string, audioSrc: string) => void;
  onStopSpeaking: () => void;
}

export function Checklist({
  steps,
  checkedItems,
  onToggle,
  situationId,
  canonicalSituationId,
  situationTitle,
  copiedScript,
  onCopy,
  speakingId,
  onSpeak,
  onStopSpeaking,
}: ChecklistProps) {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const headingClass = getTextSizeClass("title", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  // Single-open script state: only one script expanded at a time across top-level steps
  const [openScriptIdx, setOpenScriptIdx] = useState<number | null>(null);

  return (
    <section className="mb-10" aria-labelledby="checklist-heading">
      <div className="flex-col justify-end items-end">
        <h2
          id="checklist-heading"
          className={cn(
            "font-semibold text-foreground flex items-center gap-2",
            headingClass,
          )}
        >
          <AlertCircleIcon
            className="h-5 w-5 text-primary shrink-0"
            aria-hidden="true"
          />
          {situationTitle}
        </h2>
        <div className="flex items-center gap-x-1 text-xs text-muted-foreground ms-7 mt-0.5 mb-2">
          <p>{t("detail.checklistHint")}</p>
          <ArrowDownIcon width="15px" aria-hidden="true" />
        </div>
      </div>
      <div
        className="space-y-2"
        role="group"
        aria-label={t("checklist.steps")}
      >
        {steps.map((step, idx) => {
          const key = `${situationId}-${idx}`;
          const isChecked = !!checkedItems[key];
          const checkboxId = `checkbox-${key}`;
          const hasScript = !!step.script;
          const hasConditionals = step.conditionals.length > 0;
          const hasInlineContent = hasScript || hasConditionals;

          return (
            <div key={key} className="grid grid-cols-[1.5rem_1fr] items-start">
              {/* Left column: number + connector arrow */}
              <div className="flex flex-col gap-3 items-center justify-start pt-4">
                <span
                  className={cn(
                    "text-xs tabular-nums",
                    isChecked ? "text-muted-foreground" : "text-foreground",
                  )}
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>
                {idx + 1 < steps.length && (
                  <ArrowDownIcon
                    strokeWidth={1}
                    size={10}
                    className="text-muted-foreground"
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Right column: step content + optional inline children */}
              <div className="rounded-xl bg-card/60 shadow-sm">
                {/* Step text — tappable for check-off */}
                <button
                  type="button"
                  id={checkboxId}
                  onClick={() => onToggle(key)}
                  role="checkbox"
                  aria-checked={isChecked}
                  aria-label={`${t("checklist.step")} ${idx + 1}: ${step.text}`}
                  className={cn(
                    "w-full text-start p-4 rounded-xl",
                    "flex gap-3 items-start min-h-11",
                    "transition-colors motion-reduce:transition-none",
                    "hover:bg-muted/50 active:bg-muted/70",
                    "focus-visible:outline-none focus-visible:ring-2",
                    "focus-visible:ring-primary focus-visible:ring-offset-2",
                    isChecked && "text-muted-foreground",
                  )}
                >
                  <span className="shrink-0 mt-0.5" aria-hidden="true">
                    {isChecked ? (
                      <CheckCircle2Icon className="h-5 w-5 text-primary" />
                    ) : (
                      <span className="inline-flex h-5 w-5 rounded-full border border-border bg-background" />
                    )}
                  </span>
                  <div className="flex flex-col gap-1">
                    <p
                      className={cn(
                        "leading-relaxed font-medium",
                        isChecked ? "text-muted-foreground" : "text-foreground",
                        bodyClass,
                      )}
                    >
                      {step.text}
                    </p>
                    {step.note && (
                      <p className="text-sm text-muted-foreground leading-snug">
                        {step.note}
                      </p>
                    )}
                  </div>
                </button>

                {/* Inline children — deeper background to show depth */}
                {hasInlineContent && (
                  <div className="mx-2 mb-2 px-3 pb-3 pt-2 space-y-3 rounded-lg">
                    <hr className="border-border/60" />
                    {hasScript && (
                      <InlineScript
                        script={step.script!}
                        situationId={canonicalSituationId}
                        scriptId={`s-${idx}`}
                        copiedScript={copiedScript}
                        onCopy={onCopy}
                        isOpen={openScriptIdx === idx}
                        onToggle={() =>
                          setOpenScriptIdx((prev) =>
                            prev === idx ? null : idx,
                          )
                        }
                        speakingId={speakingId}
                        onSpeak={onSpeak}
                        onStopSpeaking={onStopSpeaking}
                      />
                    )}
                    {hasConditionals && (
                      <ConditionalAccordion
                        conditionals={step.conditionals}
                        inline
                        copiedScript={copiedScript}
                        onCopy={onCopy}
                        situationId={canonicalSituationId}
                        scriptIdPrefix={`s-${idx}`}
                        speakingId={speakingId}
                        onSpeak={onSpeak}
                        onStopSpeaking={onStopSpeaking}
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
