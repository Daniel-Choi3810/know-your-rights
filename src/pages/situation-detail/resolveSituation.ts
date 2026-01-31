import { SITUATION_ALIASES } from "./situationAliases";
import { SituationData } from "./types";

export function resolveSituation(
  situations: Record<string, SituationData>,
  id: string,
  language: string,
) {
  if (situations[id]) {
    return { situation: situations[id], title: situations[id].title };
  }

  const alias = SITUATION_ALIASES[language]?.[id];
  if (!alias) return null;

  const base = situations[alias.mapsTo];
  if (!base) return null;

  return {
    situation: base,
    title: alias.title,
    note: alias.note,
  };
}
