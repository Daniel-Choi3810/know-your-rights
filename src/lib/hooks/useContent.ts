import { useLanguage } from "@/context/LanguageContext";
import {
  ResourcesContent,
  loadAbout,
  loadResources,
  loadRights,
  loadSituations,
  type AboutContent,
  type RightsContent,
  type SituationsContent,
} from "@/lib/content";
import { SOURCES } from "@/pages/about/constants";
import { RESOURCE_SECTIONS } from "@/pages/resources/constants";
import {
  CORE_RIGHTS,
  REMINDERS,
  SEARCHES_AND_WARRANTS,
} from "@/pages/rights/constants";
import { SITUATION_DATA } from "@/pages/situation-detail/constants";
import { useEffect, useState } from "preact/hooks";

/**
 * Load situations content from JSON with inline fallback.
 * Returns data immediately from inline constants, then updates
 * from JSON if available. Re-fetches when language changes.
 */
export function useSituations(): SituationsContent {
  const { lang } = useLanguage();
  const [data, setData] = useState<SituationsContent>(SITUATION_DATA);

  useEffect(() => {
    let cancelled = false;

    loadSituations(lang)
      .then((result) => {
        if (!cancelled) {
          setData(result);
        }
      })
      .catch(() => {
        // Inline fallback already set as initial state
      });

    return () => {
      cancelled = true;
    };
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
    let cancelled = false;

    loadRights(lang)
      .then((result) => {
        if (!cancelled) {
          setData(result);
        }
      })
      .catch(() => {
        // Inline fallback already set as initial state
      });

    return () => {
      cancelled = true;
    };
  }, [lang]);

  return data;
}

/**
 * Load resources content from JSON with inline fallback.
 * Returns data immediately from inline constants, then updates
 * from JSON if available. Re-fetches when language changes.
 */
export function useResources(): ResourcesContent {
  const { lang } = useLanguage();
  const [data, setData] = useState<ResourcesContent>(RESOURCE_SECTIONS);

  useEffect(() => {
    let cancelled = false;

    loadResources(lang)
      .then((result) => {
        if (!cancelled) {
          setData(result);
        }
      })
      .catch(() => {
        // Inline fallback already set as initial state
      });

    return () => {
      cancelled = true;
    };
  }, [lang]);

  return data;
}

/**
 * Load about content from JSON with inline fallback.
 * Returns data immediately from inline constants, then updates
 * from JSON if available. Re-fetches when language changes.
 */
export function useAbout(): AboutContent {
  const { lang } = useLanguage();
  const [data, setData] = useState<AboutContent>({ sources: SOURCES });

  useEffect(() => {
    let cancelled = false;

    loadAbout(lang)
      .then((result) => {
        if (!cancelled) {
          setData(result);
        }
      })
      .catch(() => {
        // Inline fallback already set as initial state
      });

    return () => {
      cancelled = true;
    };
  }, [lang]);

  return data;
}
