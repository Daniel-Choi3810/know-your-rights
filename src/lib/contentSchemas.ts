import { z } from "zod";

import { CANONICAL_SITUATION_IDS } from "@/lib/scripts";
import type {
  ResourceItemData,
  ResourceSectionData,
} from "@/pages/resources/constants";
import type {
  ActionMeta,
  ChecklistStep,
  ConditionalItem,
  RememberItem,
  SituationContext,
  SituationData,
  StepItem,
} from "@/pages/situation-detail/types";

export const SITUATION_CONTEXTS = [
  "home",
  "public",
  "vehicle",
  "work",
  "custody",
  "witness",
] as const satisfies readonly SituationContext[];

export const situationContextSchema = z.enum(SITUATION_CONTEXTS);

export const actionMetaSchema: z.ZodType<ActionMeta> = z.object({
  type: z.literal("route"),
  to: z.enum(CANONICAL_SITUATION_IDS),
});

export const stepItemSchema: z.ZodType<StepItem> = z.object({
  text: z.string(),
  script: z.string().optional(),
});

export const conditionalItemSchema: z.ZodType<ConditionalItem> = z.lazy(() =>
  z.object({
    heading: z.string(),
    action: actionMetaSchema.optional(),
    steps: z.array(stepItemSchema),
    children: z.array(conditionalItemSchema).optional(),
  }),
);

export const checklistStepSchema: z.ZodType<ChecklistStep> = z.object({
  text: z.string(),
  script: z.string().optional(),
  conditionals: z.array(conditionalItemSchema).optional(),
  note: z.string().optional(),
});

export const rememberItemSchema: z.ZodType<RememberItem> = z.object({
  items: z.array(z.string()),
});

export const situationDataSchema: z.ZodType<SituationData> = z.object({
  title: z.string(),
  checklist: z.array(checklistStepSchema),
  context: situationContextSchema,
  remember: rememberItemSchema,
});

export const situationsContentSchema = z.record(
  z.string(),
  situationDataSchema,
);

export const rightItemSchema = z.object({
  title: z.string(),
  description: z.string(),
  amendments: z.array(z.string()),
});

export const rightsContentSchema = z.object({
  coreRights: z.array(rightItemSchema),
  searchesAndWarrants: z.array(rightItemSchema),
  reminders: z.array(z.string()),
});

export const resourceItemDataSchema: z.ZodType<ResourceItemData> = z.object({
  name: z.string(),
  description: z.string().optional(),
  note: z.string().optional(),
  phone: z.string().optional(),
  website: z.string().optional(),
});

export const resourceSectionDataSchema: z.ZodType<ResourceSectionData> =
  z.object({
    id: z.string(),
    items: z.array(resourceItemDataSchema),
  });

export const resourcesContentSchema = z.array(resourceSectionDataSchema);
