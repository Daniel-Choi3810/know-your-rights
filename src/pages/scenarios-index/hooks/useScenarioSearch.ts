import { useMemo } from "preact/hooks";
import { SCENARIO_CONTEXTS } from "../../scenario-detail/types";
import type { ScenarioData } from "../../scenario-detail/types";
import { SCENARIOS_BY_CONTEXT } from "../constants";

interface UseScenarioSearchResult {
  filteredScenarios: Record<string, ScenarioData[]>;
  hasResults: boolean;
}

/**
 * Hook to filter scenarios based on search query.
 * Searches across title, context label, and checklist items.
 */
export function useScenarioSearch(searchQuery: string): UseScenarioSearchResult {
  const filteredScenarios = useMemo(() => {
    const trimmedQuery = searchQuery.trim();

    if (!trimmedQuery) {
      return SCENARIOS_BY_CONTEXT;
    }

    const query = trimmedQuery.toLowerCase();
    const filtered: Record<string, ScenarioData[]> = {};

    Object.entries(SCENARIOS_BY_CONTEXT).forEach(([context, scenarios]) => {
      const matches = scenarios.filter((scenario) => {
        // Check title
        if (scenario.title.toLowerCase().includes(query)) return true;

        // Check context label
        const contextLabel = SCENARIO_CONTEXTS[context];
        if (contextLabel?.toLowerCase().includes(query)) return true;

        // Check checklist items
        if (scenario.checklist.some((item) => item.toLowerCase().includes(query))) {
          return true;
        }

        return false;
      });

      if (matches.length > 0) {
        filtered[context] = matches;
      }
    });

    return filtered;
  }, [searchQuery]);

  const hasResults = Object.keys(filteredScenarios).length > 0;

  return { filteredScenarios, hasResults };
}
