import { useLanguage } from "@/context/LanguageContext";
import {
  ResourcesContent,
  getCachedResources,
  getCachedRights,
  getCachedSituations,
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
 * Uses synchronous cache check to avoid wrong-language flash.
 * English inline constants are used only when no cached data exists.
 */
export function useSituations(): SituationsContent {
  const { lang } = useLanguage();
  const [data, setData] = useState<SituationsContent>(
    () => getCachedSituations(lang) ?? SITUATION_DATA,
  );

  useEffect(() => {
    let cancelled = false;

    // Synchronously use cached data if available (avoids stale-language flash)
    const cached = getCachedSituations(lang);
    if (cached) {
      setData(cached);
    }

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
 * Uses synchronous cache check to avoid wrong-language flash.
 * English inline constants are used only when no cached data exists.
 */
export function useRights(): RightsContent {
  const { lang } = useLanguage();
  const fallback: RightsContent = {
    coreRights: [...CORE_RIGHTS],
    searchesAndWarrants: [...SEARCHES_AND_WARRANTS],
    reminders: [...REMINDERS],
  };
  const [data, setData] = useState<RightsContent>(
    () => getCachedRights(lang) ?? fallback,
  );

  useEffect(() => {
    let cancelled = false;

    const cached = getCachedRights(lang);
    if (cached) {
      setData(cached);
    }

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
 * Uses synchronous cache check to avoid wrong-language flash.
 * English inline constants are used only when no cached data exists.
 */
export function useResources(): ResourcesContent {
  const { lang } = useLanguage();
  const [data, setData] = useState<ResourcesContent>(
    () => getCachedResources(lang) ?? RESOURCE_SECTIONS,
  );

  useEffect(() => {
    let cancelled = false;

    const cached = getCachedResources(lang);
    if (cached) {
      setData(cached);
    }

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
 * About content uses inline data only (no JSON file exists).
 */
export function useAbout(): AboutContent {
  return { sources: SOURCES };
}
