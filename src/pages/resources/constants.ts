import type { TranslationKey } from "@/lib/i18n";

export interface ResourceItemData {
  name: string;
  description?: string;
  note?: string;
  phone?: string;
  website?: string;
}

export interface ResourceSectionData {
  id: string;
  items: ResourceItemData[];
}

/**
 * Metadata mapping for resource sections to translation keys.
 * Keeps translations separate from content data.
 */
export const RESOURCE_SECTION_METADATA: Record<
  string,
  { titleKey: TranslationKey; helperKey: TranslationKey }
> = {
  "help-now": {
    titleKey: "resources.section.helpNow.title",
    helperKey: "resources.section.helpNow.helper",
  },
  "legal-orgs": {
    titleKey: "resources.section.legalOrgs.title",
    helperKey: "resources.section.legalOrgs.helper",
  },
  prep: {
    titleKey: "resources.section.prep.title",
    helperKey: "resources.section.prep.helper",
  },
};
