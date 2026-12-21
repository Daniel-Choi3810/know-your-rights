/**
 * Content loading utilities for fetching JSON content.
 * Payloads are validated at this boundary; callers handle fetch/validation errors.
 */

import type { ZodType } from "zod";

import {
  resourcesContentSchema,
  rightsContentSchema,
  situationsContentSchema,
} from "@/lib/contentSchemas";
import type { SourceItem } from "@/pages/about/constants";
import type { ResourceSectionData } from "@/pages/resources/constants";
import type { SituationData } from "@/pages/situation-detail/types";

// -- Types --

export interface RightItem {
  title: string;
  description: string;
  amendments: readonly string[];
}

export interface RightsContent {
  coreRights: readonly RightItem[];
  searchesAndWarrants: readonly RightItem[];
  reminders: readonly string[];
}

export type SituationsContent = Record<string, SituationData>;

export type ResourcesContent = readonly ResourceSectionData[];

export interface AboutContent {
  sources: readonly SourceItem[];
}

// -- In-memory cache (per-language) --

const cachedSituations: Partial<Record<SupportedLang, SituationsContent>> = {};
const cachedRights: Partial<Record<SupportedLang, RightsContent>> = {};
const cachedResources: Partial<Record<SupportedLang, ResourcesContent>> = {};

// -- Language --

export const DEFAULT_LANG = "en";
export const SUPPORTED_LANGS = ["en", "es", "zh", "ko", "vi"] as const;
export type SupportedLang = (typeof SUPPORTED_LANGS)[number];

export const LANGUAGE_META: Record<SupportedLang, { label: string; nativeName: string; flag: string; dir: "ltr" | "rtl" }> = {
  en: { label: "EN", nativeName: "English", flag: "\uD83C\uDDFA\uD83C\uDDF8", dir: "ltr" },
  es: { label: "ES", nativeName: "Español", flag: "\uD83C\uDDF2\uD83C\uDDFD", dir: "ltr" },
  zh: { label: "ZH", nativeName: "中文", flag: "\uD83C\uDDE8\uD83C\uDDF3", dir: "ltr" },
  ko: { label: "KO", nativeName: "한국어", flag: "🇰🇷", dir: "ltr" },
  vi: { label: "VI", nativeName: "Tiếng Việt", flag: "🇻🇳", dir: "ltr" },
};

export function getLangDir(lang: SupportedLang): "ltr" | "rtl" {
  return LANGUAGE_META[lang].dir;
}

const LANG_STORAGE_KEY = "kyr-lang";

function isSupportedLang(value: string): value is SupportedLang {
  return SUPPORTED_LANGS.some((lang) => lang === value);
}

/**
 * Parse a `lang` query parameter from a location search string.
 * Returns the language only when it is a supported code after trim/lowercase.
 */
export function parseLangParam(search: string): SupportedLang | null {
  const raw = new URLSearchParams(search).get("lang");
  if (raw === null) return null;

  const normalized = raw.trim().toLowerCase();
  return isSupportedLang(normalized) ? normalized : null;
}

export function getLang(): SupportedLang {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored && isSupportedLang(stored)) {
      return stored;
    }
    return DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

/**
 * Set the active language.
 * Content hooks re-fetch automatically when `lang` changes.
 * Previous language data stays cached for instant switch-back.
 */
export function setLang(lang: SupportedLang): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // localStorage unavailable
  }
}

// -- Fetch helpers --

async function fetchJSON<T>(path: string, schema: ZodType<T>): Promise<T> {
  const response = await fetch(path);
  if (!response.ok)
    throw new Error(`Failed to fetch ${path}: ${response.status}`);
  const raw: unknown = await response.json();
  return schema.parse(raw);
}

/**
 * Load situations content from JSON.
 * Returns cached data if available for the specified language, otherwise fetches.
 * @param lang - The language to load content for (passed explicitly to avoid race conditions)
 */
export async function loadSituations(lang?: SupportedLang): Promise<SituationsContent> {
  const targetLang = lang ?? getLang();
  const cached = cachedSituations[targetLang];
  if (cached) return cached;

  const data = await fetchJSON(
    `/content/${targetLang}/situations.json`,
    situationsContentSchema,
  );
  cachedSituations[targetLang] = data;
  return data;
}

/**
 * Load rights content from JSON.
 * Returns cached data if available for the specified language, otherwise fetches.
 * @param lang - The language to load content for (passed explicitly to avoid race conditions)
 */
export async function loadRights(lang?: SupportedLang): Promise<RightsContent> {
  const targetLang = lang ?? getLang();
  const cached = cachedRights[targetLang];
  if (cached) return cached;

  const data = await fetchJSON(`/content/${targetLang}/rights.json`, rightsContentSchema);
  cachedRights[targetLang] = data;
  return data;
}

/**
 * Loads resources content from JSON.
 * Returns cached data if available for the specified language, otherwise fetches.
 * @param lang - The language to load content for (passed explicitly to avoid race conditions)
 */
export async function loadResources(lang?: SupportedLang): Promise<ResourcesContent> {
  const targetLang = lang ?? getLang();
  const cached = cachedResources[targetLang];
  if (cached) return cached;

  const data = await fetchJSON(
    `/content/${targetLang}/resources.json`,
    resourcesContentSchema,
  );
  cachedResources[targetLang] = data;
  return data;
}

// -- Synchronous cache accessors (for hooks to avoid wrong-language flash) --

export function getCachedSituations(lang: SupportedLang): SituationsContent | undefined {
  return cachedSituations[lang];
}

export function getCachedRights(lang: SupportedLang): RightsContent | undefined {
  return cachedRights[lang];
}

export function getCachedResources(lang: SupportedLang): ResourcesContent | undefined {
  return cachedResources[lang];
}

export function clearContentCache(): void {
  // Clear all language caches
  for (const lang of SUPPORTED_LANGS) {
    delete cachedSituations[lang];
    delete cachedRights[lang];
    delete cachedResources[lang];
  }
}
