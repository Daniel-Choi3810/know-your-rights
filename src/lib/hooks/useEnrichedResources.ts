import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";
import type { ResourceItemData } from "@/pages/resources/constants";
import { RESOURCE_SECTION_METADATA } from "@/pages/resources/constants";
import { useMemo } from "preact/hooks";
import { useResources, type ContentQuery } from "./useContent";

export interface EnrichedResourceSection {
  id: string;
  titleKey: string;
  title: string; // Translated title
  helperKey: string;
  helper: string; // Translated helper text
  items: readonly ResourceItemData[];
}

/**
 * Load resources with translated metadata.
 * Combines JSON content data with translation keys from constants.
 * Re-computes when language changes (via useT dependency).
 */
export function useEnrichedResources(): ContentQuery<
  readonly EnrichedResourceSection[]
> {
  const { lang } = useLanguage();
  const t = useT();
  const { data, loading, error, retry } = useResources();

  const enriched = useMemo(() => {
    if (!data) return null;

    return data.map((section) => {
      const metadata = RESOURCE_SECTION_METADATA[section.id];

      if (!metadata) {
        console.warn(`Missing metadata for resource section: ${section.id}`);
        return {
          id: section.id,
          titleKey: "",
          title: "",
          helperKey: "",
          helper: "",
          items: section.items,
        };
      }

      return {
        id: section.id,
        titleKey: metadata.titleKey,
        title: t(metadata.titleKey),
        helperKey: metadata.helperKey,
        helper: t(metadata.helperKey),
        items: section.items,
      };
    });
  }, [data, lang, t]);

  return { data: enriched, loading, error, retry };
}
