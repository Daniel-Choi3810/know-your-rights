// withAliasesForSearch.ts
import type { SupportedLang } from "@/lib/content";
import type { SituationData } from "@/pages/situation-detail/types";
import { SITUATION_ALIASES } from "../situation-detail/situationAliases";

export function withAliasesForSearch(
  situations: Record<string, SituationData>,
  language: SupportedLang,
): Record<string, SituationData> {
  const out: Record<string, SituationData> = { ...situations };
  const aliases = SITUATION_ALIASES[language] ?? {};

  for (const [aliasId, alias] of Object.entries(aliases)) {
    const base = situations[alias.mapsTo];
    if (!base) continue;

    // Synthetic "search entry" that shares canonical content but has alias title
    out[aliasId] = {
      ...base,
      title: alias.title,
      // optional: if your type allows extras:
      // aliasOf: alias.mapsTo,
    };
  }

  return out;
}
