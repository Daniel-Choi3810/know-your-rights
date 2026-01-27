import {
  Home,
  Users,
  Briefcase,
  Car,
  AlertTriangle,
  HelpCircle,
} from "lucide-react";
import type { SituationContext } from "../situation-detail/types";
import { SITUATION_DATA } from "../situation-detail/constants";
import type { SituationData } from "../situation-detail/types";

/** Icons for each situation context */
export const CONTEXT_ICONS: Record<SituationContext, typeof Home> = {
  home: Home,
  public: Users,
  work: Briefcase,
  vehicle: Car,
  custody: AlertTriangle,
  witness: HelpCircle,
};

/** Pre-computed situations grouped by context (avoids recalculation) */
export const SITUATIONS_BY_CONTEXT: Record<string, SituationData[]> = (() => {
  const grouped: Record<string, SituationData[]> = {};
  Object.values(SITUATION_DATA).forEach((situation) => {
    if (!grouped[situation.context]) {
      grouped[situation.context] = [];
    }
    grouped[situation.context].push(situation);
  });
  return grouped;
})();

/** Pre-computed title-to-ID mapping for O(1) lookup */
export const SITUATION_ID_BY_TITLE: Record<string, string> = (() => {
  const mapping: Record<string, string> = {};
  Object.entries(SITUATION_DATA).forEach(([id, data]) => {
    mapping[data.title] = id;
  });
  return mapping;
})();

/** Search suggestion chips for empty state */
export const SEARCH_SUGGESTIONS = [
  { label: "traffic stop", query: "traffic" },
  { label: "work issues", query: "work" },
  { label: "someone at door", query: "door" },
] as const;
