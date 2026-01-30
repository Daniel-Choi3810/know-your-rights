import { useMemo } from "preact/hooks";
import { useLanguage } from "@/context/LanguageContext";
import { useResources } from "./useContent";
import { RESOURCE_SECTION_METADATA } from "@/pages/resources/constants";
import type { ResourceItemData } from "@/pages/resources/constants";
import { useT } from "@/lib/i18n";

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
export function useEnrichedResources(): readonly EnrichedResourceSection[] {
  const { lang } = useLanguage();
  const t = useT();
  const resourcesData = useResources();

  return useMemo(() => {
    return resourcesData.map((section) => {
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
  }, [resourcesData, lang, t]);
}
