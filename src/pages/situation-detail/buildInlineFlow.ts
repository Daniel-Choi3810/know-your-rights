import type { ChecklistStep, InlineFlowStep } from "./types";

/**
 * Normalises ChecklistStep[] (from JSON / constants) into InlineFlowStep[]
 * consumed by the Checklist renderer.
 *
 * Each checklist step already declares its own optional script and
 * conditionals, so this is a straight mapping that defaults missing
 * optional fields.
 */
export function buildInlineFlow(checklist: ChecklistStep[]): InlineFlowStep[] {
  if (!Array.isArray(checklist)) return [];
  return checklist.map((step) => ({
    text: step.text,
    script: step.script,
    conditionals: step.conditionals ?? [],
    note: step.note,
  }));
}
