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
  community: {
    titleKey: "resources.section.community.title",
    helperKey: "resources.section.community.helper",
  },
};

export const RESOURCE_SECTIONS: readonly ResourceSectionData[] = [
  {
    id: "help-now",
    items: [
      {
        name: "Legal Aid Society",
        description: "Free legal assistance for low-income individuals.",
        note: "Available 24/7",
        phone: "+1-555-0101",
        website: "https://example.com/legal-aid",
      },
      {
        name: "Community Support Hotline",
        description: "Crisis support and referral services.",
        note: "Bilingual support",
        phone: "+1-555-0102",
        website: "https://example.com/support",
      },
      {
        name: "Local Rights Coalition",
        description: "Community organizing and emergency assistance.",
        phone: "+1-555-0103",
        website: "https://example.com/rights-coalition",
      },
    ],
  },
  {
    id: "legal-orgs",
    items: [
      {
        name: "National Civil Rights Bureau",
        description: "Research and policy on civil rights protections.",
        note: "National resource",
        website: "https://example.com/civil-rights",
      },
      {
        name: "Constitutional Rights Center",
        description: "Education on constitutional protections.",
        website: "https://example.com/constitution-center",
      },
      {
        name: "Immigrant Rights Alliance",
        description: "Resources specific to immigration and rights.",
        note: "Multiple languages",
        website: "https://example.com/immigrant-rights",
      },
    ],
  },
  {
    id: "prep",
    items: [
      {
        name: "Rights Guide Archives",
        description: "Searchable database of detailed guides and FAQs.",
        website: "https://example.com/guides",
      },
      {
        name: "Legal Literacy Project",
        description: "Free educational materials on law and rights.",
        website: "https://example.com/literacy",
      },
      {
        name: "Know Your Rights Workshops",
        description: "Find free workshops and community trainings.",
        website: "https://example.com/workshops",
      },
    ],
  },
  {
    id: "community",
    items: [
      {
        name: "Neighborhood Action Network",
        description: "Local organizing and mutual aid programs.",
        phone: "+1-555-0104",
        website: "https://example.com/neighborhood-action",
      },
      {
        name: "Mental Health & Wellness Hub",
        description: "Counseling and wellness resources for processing trauma.",
        phone: "+1-555-0105",
        website: "https://example.com/wellness",
      },
      {
        name: "Community Bail Fund",
        description: "Support for people detained and unable to afford bail.",
        phone: "+1-555-0106",
        website: "https://example.com/bail-fund",
      },
    ],
  },
] as const;
