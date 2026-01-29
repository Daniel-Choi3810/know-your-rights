import { useState, useEffect } from "preact/hooks";
import {
  loadSituations,
  loadRights,
  type SituationsContent,
  type RightsContent,
} from "@/lib/content";
import { useLanguage } from "@/context/LanguageContext";
import { SITUATION_DATA } from "@/pages/situation-detail/constants";
import {
  CORE_RIGHTS,
  SEARCHES_AND_WARRANTS,
  REMINDERS,
} from "@/pages/rights/constants";

/**
 * Load situations content from JSON with inline fallback.
 * Returns data immediately from inline constants, then updates
 * from JSON if available. Re-fetches when language changes.
 */
export function useSituations(): SituationsContent {
  const { lang } = useLanguage();
  const [data, setData] = useState<SituationsContent>(SITUATION_DATA);

  useEffect(() => {
    loadSituations()
      .then(setData)
      .catch(() => {
        // Inline fallback already set as initial state
      });
  }, [lang]);

  return data;
}

/**
 * Load rights content from JSON with inline fallback.
 * Returns data immediately from inline constants, then updates
 * from JSON if available. Re-fetches when language changes.
 */
export function useRights(): RightsContent {
  const { lang } = useLanguage();
  const [data, setData] = useState<RightsContent>({
    coreRights: [...CORE_RIGHTS],
    searchesAndWarrants: [...SEARCHES_AND_WARRANTS],
    reminders: [...REMINDERS],
  });

  useEffect(() => {
    loadRights()
      .then(setData)
      .catch(() => {
        // Inline fallback already set as initial state
      });
  }, [lang]);

  return data;
}
