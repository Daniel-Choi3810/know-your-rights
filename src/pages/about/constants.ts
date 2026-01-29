import { ShieldIcon, InfoIcon, LockIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { TranslationKey } from "@/lib/i18n";

export interface InfoItem {
  textKey: TranslationKey;
}

export interface InfoSectionData {
  titleKey: TranslationKey;
  icon: LucideIcon;
  variant: "default" | "muted";
  items: InfoItem[];
}

export const INFO_SECTIONS: readonly InfoSectionData[] = [
  {
    titleKey: "about.info.whatThisIs.title",
    icon: ShieldIcon,
    variant: "default",
    items: [
      { textKey: "about.info.whatThisIs.item1" },
      { textKey: "about.info.whatThisIs.item2" },
      { textKey: "about.info.whatThisIs.item3" },
    ],
  },
  {
    titleKey: "about.info.whatThisIsNot.title",
    icon: InfoIcon,
    variant: "muted",
    items: [
      { textKey: "about.info.whatThisIsNot.item1" },
      { textKey: "about.info.whatThisIsNot.item2" },
      { textKey: "about.info.whatThisIsNot.item3" },
    ],
  },
  {
    titleKey: "about.info.privacy.title",
    icon: LockIcon,
    variant: "default",
    items: [
      { textKey: "about.info.privacy.item1" },
      { textKey: "about.info.privacy.item2" },
      { textKey: "about.info.privacy.item3" },
    ],
  },
] as const;

export interface SourceItem {
  name: string;
  url: string;
}

export const SOURCES: readonly SourceItem[] = [
  {
    name: "American Civil Liberties Union (ACLU)",
    url: "https://www.aclu.org/know-your-rights",
  },
  {
    name: "National Immigration Law Center (NILC)",
    url: "https://www.nilc.org/get-involved/community-education-resources/know-your-rights/",
  },
  {
    name: "Immigrant Legal Resource Center (ILRC)",
    url: "https://www.ilrc.org/know-your-rights",
  },
  {
    name: "National Lawyers Guild",
    url: "https://www.nlg.org/know-your-rights/",
  },
] as const;

export const LAST_REVIEWED = "January 2026";

export const CONTACT_EMAIL = "contact@knowyourrights.app";
