import { useLanguage } from "@/context/LanguageContext";
import {
  getCachedResources,
  getCachedRights,
  getCachedSituations,
  loadResources,
  loadRights,
  loadSituations,
  type AboutContent,
  type ResourcesContent,
  type RightsContent,
  type SituationsContent,
  type SupportedLang,
} from "@/lib/content";
import { SOURCES } from "@/pages/about/constants";
import { useCallback, useEffect, useState } from "preact/hooks";

export interface ContentQuery<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  retry: () => void;
}

interface ContentResult<T> {
  lang: SupportedLang;
  data: T | null;
  loading: boolean;
  error: Error | null;
}

function toError(caught: unknown): Error {
  return caught instanceof Error ? caught : new Error("Failed to load content");
}

function useContentQuery<T>(
  getCached: (lang: SupportedLang) => T | undefined,
  load: (lang: SupportedLang) => Promise<T>,
): ContentQuery<T> {
  const { lang } = useLanguage();
  const cached = getCached(lang);
  const [result, setResult] = useState<ContentResult<T>>(() => {
    const initial = getCached(lang);
    return {
      lang,
      data: initial ?? null,
      loading: !initial,
      error: null,
    };
  });
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const cachedNow = getCached(lang);
    if (cachedNow) {
      setResult({ lang, data: cachedNow, loading: false, error: null });
      return;
    }

    setResult({ lang, data: null, loading: true, error: null });
    load(lang)
      .then((data) => {
        if (!cancelled) {
          setResult({ lang, data, loading: false, error: null });
        }
      })
      .catch((caught: unknown) => {
        if (!cancelled) {
          setResult({
            lang,
            data: null,
            loading: false,
            error: toError(caught),
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [lang, retryCount, getCached, load]);

  const retry = useCallback(() => {
    setResult({ lang, data: null, loading: true, error: null });
    setRetryCount((count) => count + 1);
  }, [lang]);

  if (cached) {
    return { data: cached, loading: false, error: null, retry };
  }

  if (result.lang !== lang) {
    return { data: null, loading: true, error: null, retry };
  }

  return {
    data: result.data,
    loading: result.loading,
    error: result.error,
    retry,
  };
}

/**
 * Load situations content from JSON.
 * Uses synchronous cache reads so cached languages render with loading: false.
 */
export function useSituations(): ContentQuery<SituationsContent> {
  return useContentQuery(getCachedSituations, loadSituations);
}

/**
 * Load rights content from JSON.
 * Uses synchronous cache reads so cached languages render with loading: false.
 */
export function useRights(): ContentQuery<RightsContent> {
  return useContentQuery(getCachedRights, loadRights);
}

/**
 * Load resources content from JSON.
 * Uses synchronous cache reads so cached languages render with loading: false.
 */
export function useResources(): ContentQuery<ResourcesContent> {
  return useContentQuery(getCachedResources, loadResources);
}

/**
 * About content uses inline data only (no JSON file exists).
 */
export function useAbout(): AboutContent {
  return { sources: SOURCES };
}
