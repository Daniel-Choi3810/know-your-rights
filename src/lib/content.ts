/**
 * Content loading utilities for fetching JSON content.
 * Falls back to inline data if fetch fails (offline without cache, etc.)
 */

import type { SourceItem } from "@/pages/about/constants";
import { ResourceSectionData } from "@/pages/resources/constants";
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
const cachedAbout: Partial<Record<SupportedLang, AboutContent>> = {};

// -- Language --

export const DEFAULT_LANG = "en";
export const SUPPORTED_LANGS = ["en", "es"] as const;
export type SupportedLang = (typeof SUPPORTED_LANGS)[number];

const LANG_STORAGE_KEY = "kyr-lang";

export function getLang(): SupportedLang {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored && SUPPORTED_LANGS.includes(stored as SupportedLang)) {
      return stored as SupportedLang;
    }
    return DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

/**
 * Set the active language and clear cached content.
 * Content hooks will re-fetch on next render.
 */
export function setLang(lang: SupportedLang): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // localStorage unavailable
  }
  clearContentCache();
}

// -- Fetch helpers --

async function fetchJSON<T>(path: string): Promise<T> {
  const response = await fetch(path);
  if (!response.ok)
    throw new Error(`Failed to fetch ${path}: ${response.status}`);
  return response.json();
}

/**
 * Load situations content from JSON.
 * Returns cached data if available for the specified language, otherwise fetches.
 * @param lang - The language to load content for (passed explicitly to avoid race conditions)
 */
export async function loadSituations(lang?: SupportedLang): Promise<SituationsContent> {
  const targetLang = lang ?? getLang();
  if (cachedSituations[targetLang]) return cachedSituations[targetLang]!;

  const data = await fetchJSON<SituationsContent>(
    `/content/${targetLang}/situations.json`,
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
  if (cachedRights[targetLang]) return cachedRights[targetLang]!;

  const data = await fetchJSON<RightsContent>(`/content/${targetLang}/rights.json`);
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
  if (cachedResources[targetLang]) return cachedResources[targetLang]!;

  const data = await fetchJSON<ResourcesContent>(
    `/content/${targetLang}/resources.json`,
  );
  cachedResources[targetLang] = data;
  return data;
}

/**
 * Loads about content from JSON.
 * Returns cached data if available for the specified language, otherwise fetches.
 * @param lang - The language to load content for (passed explicitly to avoid race conditions)
 */
export async function loadAbout(lang?: SupportedLang): Promise<AboutContent> {
  const targetLang = lang ?? getLang();
  if (cachedAbout[targetLang]) return cachedAbout[targetLang]!;

  const data = await fetchJSON<AboutContent>(`/content/${targetLang}/about.json`);
  cachedAbout[targetLang] = data;
  return data;
}

export function clearContentCache(): void {
  // Clear all language caches
  for (const lang of SUPPORTED_LANGS) {
    delete cachedSituations[lang];
    delete cachedRights[lang];
    delete cachedResources[lang];
    delete cachedAbout[lang];
  }
}
