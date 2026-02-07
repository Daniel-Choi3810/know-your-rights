// resolveSituation.ts
import type { SupportedLang } from "@/lib/content";
import { CONTEXT_TO_CANONICAL, type CanonicalSituationId } from "@/lib/scripts";
import { SITUATION_ALIASES } from "./situationAliases";
import type { SituationData } from "./types";

export function resolveSituation(
  situations: Record<string, SituationData>,
  id: string,
  lang: SupportedLang,
): {
  situation: SituationData;
  title: string;
  note?: string;
  canonicalId: CanonicalSituationId;
} | null {
  // Direct canonical route
  if (situations[id]) {
    // IMPORTANT: this assumes your canonical IDs exist as keys in situations
    // If some non-canonical situations exist too, see note below.
    if (
      id === "door" ||
      id === "public" ||
      id === "work" ||
      id === "vehicle" ||
      id === "detained" ||
      id === "help"
    ) {
      return {
        situation: situations[id],
        title: situations[id].title,
        canonicalId: id,
      };
    }

    const canonicalId = CONTEXT_TO_CANONICAL[situations[id].context];
    if (!canonicalId) return null;

    // Non-canonical id: map by context to canonical scripts.
    return {
      situation: situations[id],
      title: situations[id].title,
      canonicalId,
    };
  }

  // Alias route
  const alias = SITUATION_ALIASES[lang]?.[id];
  if (!alias) return null;

  const base = situations[alias.mapsTo];
  if (!base) return null;

  return {
    situation: base,
    title: alias.title,
    note: alias.note,
    canonicalId: alias.mapsTo,
  };
}
