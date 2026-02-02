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

// -- In-memory cache --

let cachedSituations: SituationsContent | null = null;
let cachedRights: RightsContent | null = null;
let cachedResources: ResourcesContent | null = null;
let cachedAbout: AboutContent | null = null;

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
 * Returns cached data if available, otherwise fetches.
 */
export async function loadSituations(): Promise<SituationsContent> {
  if (cachedSituations) return cachedSituations;

  const lang = getLang();
  const data = await fetchJSON<SituationsContent>(
    `/content/${lang}/situations.json`,
  );
  cachedSituations = data;
  return data;
}

/**
 * Load rights content from JSON.
 * Returns cached data if available, otherwise fetches.
 */
export async function loadRights(): Promise<RightsContent> {
  if (cachedRights) return cachedRights;

  const lang = getLang();
  const data = await fetchJSON<RightsContent>(`/content/${lang}/rights.json`);
  cachedRights = data;
  return data;
}

/**
 * Loads resources content from JSON.
 * Returns cached data if available, otherwise fetches.
 */
export async function loadResources(): Promise<ResourcesContent> {
  if (cachedResources) return cachedResources;

  const lang = getLang();
  const data = await fetchJSON<ResourcesContent>(
    `/content/${lang}/resources.json`,
  );
  cachedResources = data;
  return data;
}

/**
 * Loads about content from JSON.
 * Returns cached data if available, otherwise fetches.
 */
export async function loadAbout(): Promise<AboutContent> {
  if (cachedAbout) return cachedAbout;

  const lang = getLang();
  const data = await fetchJSON<AboutContent>(`/content/${lang}/about.json`);
  cachedAbout = data;
  return data;
}
export function clearContentCache(): void {
  cachedSituations = null;
  cachedRights = null;
  cachedResources = null;
  cachedAbout = null;
}
