import { useState, useEffect } from "preact/hooks";
import {
  loadSituations,
  loadRights,
  type SituationsContent,
  type RightsContent,
} from "@/lib/content";
import { SITUATION_DATA } from "@/pages/situation-detail/constants";
import {
  CORE_RIGHTS,
  SEARCHES_AND_WARRANTS,
  REMINDERS,
} from "@/pages/quick-rights/constants";

/**
 * Load situations content from JSON with inline fallback.
 * Returns data immediately from inline constants, then updates
 * from JSON if available. No loading spinners needed.
 */
export function useSituations(): SituationsContent {
  const [data, setData] = useState<SituationsContent>(SITUATION_DATA);

  useEffect(() => {
    loadSituations()
      .then(setData)
      .catch(() => {
        // Inline fallback already set as initial state
      });
  }, []);

  return data;
}

/**
 * Load rights content from JSON with inline fallback.
 * Returns data immediately from inline constants, then updates
 * from JSON if available.
 */
export function useRights(): RightsContent {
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
  }, []);

  return data;
}
