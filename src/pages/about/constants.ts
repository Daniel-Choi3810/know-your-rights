import { ShieldIcon, InfoIcon, LockIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface InfoItem {
  text: string;
}

export interface InfoSectionData {
  title: string;
  icon: LucideIcon;
  variant: "default" | "muted";
  items: InfoItem[];
}

export const INFO_SECTIONS: readonly InfoSectionData[] = [
  {
    title: "What this app is",
    icon: ShieldIcon,
    variant: "default",
    items: [
      {
        text: "Step-by-step guidance for interactions with law enforcement across different situations.",
      },
      {
        text: "Copyable scripts and talking points to use in high-stress situations.",
      },
      {
        text: "Works completely offline—no data is collected or stored on our servers.",
      },
    ],
  },
  {
    title: "What this app is not",
    icon: InfoIcon,
    variant: "muted",
    items: [
      {
        text: "Not a replacement for legal advice. Laws and procedures vary by jurisdiction.",
      },
      {
        text: "Always consult a licensed attorney for advice on your specific situation.",
      },
      {
        text: "This information is educational in nature and may not apply to all locations.",
      },
    ],
  },
  {
    title: "Privacy",
    icon: LockIcon,
    variant: "default",
    items: [
      { text: "No tracking, analytics, or third-party services." },
      { text: "No accounts, logins, or personal information collection." },
      {
        text: "Only accessibility settings (text size) stored locally on your device.",
      },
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
