import { useMemo } from "preact/hooks";
import { SCENARIO_CONTEXTS } from "../../scenario-detail/types";
import type { ScenarioData } from "../../scenario-detail/types";
import { SCENARIOS_BY_CONTEXT } from "../constants";

interface UseScenarioSearchResult {
  filteredScenarios: Record<string, ScenarioData[]>;
  hasResults: boolean;
  totalResults: number;
}

/**
 * Simple synonyms map to improve search matching.
 * Maps common user terms to scenario-relevant keywords.
 */
const SYNONYMS: Record<string, string[]> = {
  cop: ["police", "officer", "law enforcement"],
  cops: ["police", "officer", "law enforcement"],
  police: ["officer", "cop"],
  ice: ["immigration", "detained", "custody"],
  immigration: ["ice", "detained", "custody"],
  pulled: ["traffic", "vehicle", "stop"],
  car: ["vehicle", "traffic"],
  apartment: ["home", "door"],
  house: ["home", "door"],
  job: ["work", "workplace"],
  boss: ["work", "workplace"],
  arrest: ["detained", "custody"],
  jail: ["detained", "custody"],
  lawyer: ["attorney", "rights"],
  attorney: ["lawyer", "rights"],
  search: ["consent", "warrant"],
  warrant: ["search", "door"],
};

/**
 * Expand query with synonyms for broader matching.
 */
function expandQuery(query: string): string[] {
  const queries = [query];
  const synonyms = SYNONYMS[query];
  if (synonyms) {
    queries.push(...synonyms);
  }
  return queries;
}

/**
 * Hook to filter scenarios based on search query.
 * Searches across title, context label, checklist items, scripts, and conditionals.
 */
export function useScenarioSearch(searchQuery: string): UseScenarioSearchResult {
  const filteredScenarios = useMemo(() => {
    const trimmedQuery = searchQuery.trim();

    if (!trimmedQuery) {
      return SCENARIOS_BY_CONTEXT;
    }

    const baseQuery = trimmedQuery.toLowerCase();
    const queries = expandQuery(baseQuery);
    const filtered: Record<string, ScenarioData[]> = {};

    Object.entries(SCENARIOS_BY_CONTEXT).forEach(([context, scenarios]) => {
      const matches = scenarios.filter((scenario) => {
        // Check if any query variant matches
        return queries.some((query) => {
          // Check title
          if (scenario.title.toLowerCase().includes(query)) return true;

          // Check context label
          const contextLabel = SCENARIO_CONTEXTS[context];
          if (contextLabel?.toLowerCase().includes(query)) return true;

          // Check checklist items
          if (scenario.checklist.some((item) => item.toLowerCase().includes(query))) {
            return true;
          }

          // Check scripts
          if (scenario.scripts.some((script) => script.toLowerCase().includes(query))) {
            return true;
          }

          // Check conditionals headings and steps
          if (scenario.conditionals.some((cond) =>
            cond.heading.toLowerCase().includes(query) ||
            cond.steps.some((step) => step.toLowerCase().includes(query))
          )) {
            return true;
          }

          return false;
        });
      });

      if (matches.length > 0) {
        filtered[context] = matches;
      }
    });

    return filtered;
  }, [searchQuery]);

  const hasResults = Object.keys(filteredScenarios).length > 0;
  const totalResults = Object.values(filteredScenarios).reduce(
    (sum, scenarios) => sum + scenarios.length,
    0
  );

  return { filteredScenarios, hasResults, totalResults };
}
