import type { SituationsContent } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { useMemo } from "preact/hooks";
import type {
  ChecklistStep,
  ConditionalItem,
  SituationContext,
  SituationData,
} from "../../situation-detail/types";
import {
  isSituationContext,
  SITUATION_CONTEXT_KEYS,
} from "../../situation-detail/types";

interface UseSituationSearchResult {
  filteredSituations: Partial<Record<SituationContext, SituationHit[]>>;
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
 * Case-insensitive substring match helper.
 */
function includesQuery(value: string | undefined, query: string): boolean {
  return !!value && value.toLowerCase().includes(query);
}

/**
 * Recursively match a conditional (including nested children).
 * New data model supports `children` for nested accordions.
 */
function matchConditional(cond: ConditionalItem, query: string): boolean {
  if (includesQuery(cond.heading, query)) return true;

  if (
    cond.steps?.some(
      (s) => includesQuery(s.text, query) || includesQuery(s.script, query),
    )
  ) {
    return true;
  }

  // ✅ New: recurse into nested conditionals
  if (cond.children?.some((child) => matchConditional(child, query))) {
    return true;
  }

  return false;
}

/**
 * Check whether a checklist step (including its script and conditionals)
 * matches the given search query.
 */
function matchStep(step: ChecklistStep, query: string): boolean {
  if (includesQuery(step.text, query)) return true;
  if (includesQuery(step.script, query)) return true;

  if (step.conditionals?.some((cond) => matchConditional(cond, query))) {
    return true;
  }

  return false;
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
    const grouped: Partial<Record<SituationContext, SituationHit[]>> = {};

    Object.entries(situationsData).forEach(([id, situation]) => {
      const hits = grouped[situation.context] ?? [];
      hits.push({ id, situation });
      grouped[situation.context] = hits;
    });

    return grouped;
  }, [situationsData]);

  const filteredSituations = useMemo(() => {
    // Step 1: apply context filters (OR logic)
    let base = situationsByContext;
    if (activeFilters && activeFilters.size > 0) {
      const contextFiltered: Partial<Record<SituationContext, SituationHit[]>> =
        {};
      for (const [context, situations] of Object.entries(base)) {
        if (
          situations &&
          isSituationContext(context) &&
          activeFilters.has(context)
        ) {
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
    const filtered: Partial<Record<SituationContext, SituationHit[]>> = {};

    Object.entries(base).forEach(([context, hits]) => {
      if (!hits || !isSituationContext(context)) return;

      const matches = hits.filter(({ situation }) => {
        // Check if any query variant matches
        return queries.some((query) => {
          // Check title
          if (situation.title.toLowerCase().includes(query)) return true;

          // Check context label
          const contextKey = SITUATION_CONTEXT_KEYS[context];
          const contextLabel = contextKey ? t(contextKey) : undefined;
          if (contextLabel?.toLowerCase().includes(query)) return true;

          // Check checklist items (text, scripts, and conditionals are per-step)
          if (situation.checklist.some((step) => matchStep(step, query))) {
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
