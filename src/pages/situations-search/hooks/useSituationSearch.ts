import { useMemo } from "preact/hooks";
import { SITUATION_CONTEXTS } from "../../situation-detail/types";
import type { SituationData } from "../../situation-detail/types";
import type { SituationsContent } from "@/lib/content";

interface UseSituationSearchResult {
  filteredSituations: Record<string, SituationData[]>;
  hasResults: boolean;
  totalResults: number;
}

/**
 * Simple synonyms map to improve search matching.
 * Maps common user terms to situation-relevant keywords.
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
 * Hook to filter situations based on search query.
 * Searches across title, context label, checklist items, scripts, and conditionals.
 */
export function useSituationSearch(
  searchQuery: string,
  situationsData?: SituationsContent,
): UseSituationSearchResult {
  const situationsByContext = useMemo(() => {
    if (!situationsData) return {};
    const grouped: Record<string, SituationData[]> = {};
    Object.values(situationsData).forEach((situation) => {
      if (!grouped[situation.context]) {
        grouped[situation.context] = [];
      }
      grouped[situation.context].push(situation);
    });
    return grouped;
  }, [situationsData]);

  const filteredSituations = useMemo(() => {
    const trimmedQuery = searchQuery.trim();

    if (!trimmedQuery) {
      return situationsByContext;
    }

    const baseQuery = trimmedQuery.toLowerCase();
    const queries = expandQuery(baseQuery);
    const filtered: Record<string, SituationData[]> = {};

    Object.entries(situationsByContext).forEach(([context, situations]) => {
      const matches = situations.filter((situation) => {
        // Check if any query variant matches
        return queries.some((query) => {
          // Check title
          if (situation.title.toLowerCase().includes(query)) return true;

          // Check context label
          const contextLabel = SITUATION_CONTEXTS[context];
          if (contextLabel?.toLowerCase().includes(query)) return true;

          // Check checklist items
          if (
            situation.checklist.some((item) =>
              item.toLowerCase().includes(query),
            )
          ) {
            return true;
          }

          // Check scripts
          if (
            situation.scripts.some((script) =>
              script.toLowerCase().includes(query),
            )
          ) {
            return true;
          }

          // Check conditionals headings and steps
          if (
            situation.conditionals.some(
              (cond) =>
                cond.heading.toLowerCase().includes(query) ||
                cond.steps.some((step) => step.toLowerCase().includes(query)),
            )
          ) {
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
  }, [searchQuery, situationsByContext]);

  const hasResults = Object.keys(filteredSituations).length > 0;
  const totalResults = Object.values(filteredSituations).reduce(
    (sum, situations) => sum + situations.length,
    0,
  );

  return { filteredSituations: filteredSituations, hasResults, totalResults };
}
