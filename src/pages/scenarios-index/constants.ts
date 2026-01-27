import {
  Home,
  Users,
  Briefcase,
  Car,
  AlertTriangle,
  HelpCircle,
} from "lucide-react";
import type { ScenarioContext } from "../scenario-detail/types";
import { SCENARIO_DATA } from "../scenario-detail/constants";
import type { ScenarioData } from "../scenario-detail/types";

/** Icons for each scenario context */
export const CONTEXT_ICONS: Record<ScenarioContext, typeof Home> = {
  home: Home,
  public: Users,
  work: Briefcase,
  vehicle: Car,
  custody: AlertTriangle,
  witness: HelpCircle,
};

/** Pre-computed scenarios grouped by context (avoids recalculation) */
export const SCENARIOS_BY_CONTEXT: Record<string, ScenarioData[]> = (() => {
  const grouped: Record<string, ScenarioData[]> = {};
  Object.values(SCENARIO_DATA).forEach((scenario) => {
    if (!grouped[scenario.context]) {
      grouped[scenario.context] = [];
    }
    grouped[scenario.context].push(scenario);
  });
  return grouped;
})();

/** Pre-computed title-to-ID mapping for O(1) lookup */
export const SCENARIO_ID_BY_TITLE: Record<string, string> = (() => {
  const mapping: Record<string, string> = {};
  Object.entries(SCENARIO_DATA).forEach(([id, data]) => {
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
