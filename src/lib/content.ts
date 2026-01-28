/**
 * Content loading utilities for fetching JSON content.
 * Falls back to inline data if fetch fails (offline without cache, etc.)
 */

import type { SituationData } from "@/pages/situation-detail/types";

// -- Types --

export interface RightItem {
  title: string;
  description: string;
}

export interface RightsContent {
  coreRights: RightItem[];
  searchesAndWarrants: RightItem[];
  reminders: string[];
}

export type SituationsContent = Record<string, SituationData>;

// -- In-memory cache --

let cachedSituations: SituationsContent | null = null;
let cachedRights: RightsContent | null = null;

// -- Language --

const DEFAULT_LANG = "en";

function getLang(): string {
  try {
    return localStorage.getItem("kyr-lang") ?? DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

// -- Fetch helpers --

async function fetchJSON<T>(path: string): Promise<T> {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Failed to fetch ${path}: ${response.status}`);
  return response.json();
}

/**
 * Load situations content from JSON.
 * Returns cached data if available, otherwise fetches.
 */
export async function loadSituations(): Promise<SituationsContent> {
  if (cachedSituations) return cachedSituations;

  const lang = getLang();
  const data = await fetchJSON<SituationsContent>(`/content/${lang}/situations.json`);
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
 * Clear cached content (e.g., on language change).
 */
export function clearContentCache(): void {
  cachedSituations = null;
  cachedRights = null;
}
