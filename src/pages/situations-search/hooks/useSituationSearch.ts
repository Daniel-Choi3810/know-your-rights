import type { SituationsContent } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { CONTEXT_TO_CANONICAL, SCRIPTS_BY_SITUATION_ID } from "@/lib/scripts";
import { useMemo } from "preact/hooks";
import type {
  SituationContext,
  SituationData,
} from "../../situation-detail/types";
import { SITUATION_CONTEXT_KEYS } from "../../situation-detail/types";

interface UseSituationSearchResult {
  filteredSituations: Record<string, SituationHit[]>;
  hasResults: boolean;
  totalResults: number;
}

type SituationHit = {
  id: string;
  situation: SituationData;
};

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
 * Hook to filter situations based on context filters and search query.
 * Filters by context first (OR logic), then narrows by search text.
 */
export function useSituationSearch(
  searchQuery: string,
  situationsData?: SituationsContent,
  activeFilters?: ReadonlySet<SituationContext>,
): UseSituationSearchResult {
  const t = useT();
  const situationsByContext = useMemo(() => {
    if (!situationsData) return {};
    const grouped: Record<string, SituationHit[]> = {};

    Object.entries(situationsData).forEach(([id, situation]) => {
      if (!grouped[situation.context]) grouped[situation.context] = [];
      grouped[situation.context].push({ id, situation });
    });

    return grouped;
  }, [situationsData]);

  const filteredSituations = useMemo(() => {
    // Step 1: apply context filters (OR logic)
    let base = situationsByContext;
    if (activeFilters && activeFilters.size > 0) {
      const contextFiltered: Record<string, SituationHit[]> = {};
      for (const [context, situations] of Object.entries(base)) {
        if (activeFilters.has(context as SituationContext)) {
          contextFiltered[context] = situations;
        }
      }
      base = contextFiltered;
    }

    // Step 2: apply search query within filtered contexts
    const trimmedQuery = searchQuery.trim();
    if (!trimmedQuery) {
      return base;
    }

    const baseQuery = trimmedQuery.toLowerCase();
    const queries = expandQuery(baseQuery);
    const filtered: Record<string, SituationHit[]> = {};

    Object.entries(base).forEach(([context, hits]) => {
      const matches = hits.filter(({ situation }) => {
        // Check if any query variant matches
        return queries.some((query) => {
          // Check title
          if (situation.title.toLowerCase().includes(query)) return true;

          // Check context label
          const contextKey =
            SITUATION_CONTEXT_KEYS[context as SituationContext];
          const contextLabel = contextKey ? t(contextKey) : undefined;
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
          const canonicalId = CONTEXT_TO_CANONICAL[situation.context];
          const scripts = canonicalId
            ? SCRIPTS_BY_SITUATION_ID[canonicalId]
            : [];
          if (scripts.some((script) => script.toLowerCase().includes(query))) {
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
  }, [searchQuery, situationsByContext, activeFilters, t]);

  const hasResults = Object.keys(filteredSituations).length > 0;
  const totalResults = Object.values(filteredSituations).reduce(
    (sum, situations) => sum + situations.length,
    0,
  );

  return { filteredSituations: filteredSituations, hasResults, totalResults };
}
