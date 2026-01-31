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

export const RESOURCE_SECTIONS: readonly ResourceSectionData[] = [
  {
    id: "help-now",
    items: [
      {
        name: "Immigrant Legal Resource Center (ILRC)",
        description:
          "National immigration organization with know-your-rights materials and community resources.",
        note: "May direct you to local support",
        website: "https://www.ilrc.org/community-resources",
      },
      {
        name: "National Immigrant Justice Center (NIJC)",
        description:
          "Know-your-rights guidance with practical steps for what to do during an ICE encounter.",
        note: "Educational resource; not legal advice",
        website:
          "https://immigrantjustice.org/for-immigrants/know-your-rights/ice-encounter/",
      },
      {
        name: "United We Dream",
        description:
          "National immigrant youth-led network with know-your-rights guidance and support resources.",
        note: "Start here if you need next steps",
        website: "https://unitedwedream.org/resources/know-your-rights/",
      },
      {
        name: "Immigration Advocates Network (IMMI)",
        description:
          "Plain-language immigration information to help you understand your options and what may happen next.",
        note: "Educational resource; not legal advice",
        website: "https://www.immi.org/en/Info/learning-center/",
      },
    ],
  },
  {
    id: "legal-orgs",
    items: [
      {
        name: "AILA Lawyer Search",
        description:
          "Search for an immigration attorney through a national professional association directory.",
        note: "Use to find private attorneys",
        website: "https://www.ailalawyer.com/",
      },
      {
        name: "National Immigration Legal Services Directory",
        description:
          "Search for nonprofit organizations that provide free or low-cost immigration legal services by location.",
        note: "Nationwide directory (nonprofit legal providers)",
        website:
          "https://www.immigrationadvocates.org/nonprofit/legaldirectory/",
      },
      {
        name: "CLINIC (Find Legal Help)",
        description:
          "Find immigration legal services through a nationwide network of nonprofit programs.",
        note: "Search by location",
        website:
          "https://www.cliniclegal.org/find-legal-help/affiliates/directory",
      },
    ],
  },
  {
    id: "prep",
    items: [
      {
        name: "National Immigration Law Center (NILC)",
        description:
          "Know-your-rights guides and printable resources for immigrants and families.",
        note: "Good for preparation and sharing",
        website: "https://www.nilc.org/resources/",
      },
      {
        name: "Immigrant Defense Project",
        description:
          "Know-your-rights materials focused on ICE encounters and deportation-defense basics.",
        note: "Includes multilingual resources",
        website:
          "https://www.immigrantdefenseproject.org/know-your-rights-with-ice/",
      },
      {
        name: "ACLU Immigrants' Rights",
        description:
          "Know-your-rights information for immigrants, including what to do during common enforcement encounters.",
        note: "Educational resource",
        website: "https://www.aclu.org/know-your-rights/immigrants-rights",
      },
      {
        name: "ACLU We Have Rights",
        description:
          "National campaign with practical steps for interacting with ICE (including mobile-friendly materials).",
        note: "Educational resource",
        website: "https://www.aclu.org/we-have-rights",
      },
    ],
  },
] as const;
