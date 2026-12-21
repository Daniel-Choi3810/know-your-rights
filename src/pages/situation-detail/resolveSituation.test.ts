import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { situationsContentSchema } from "@/lib/contentSchemas";
import { resolveSituation } from "./resolveSituation";
import { SITUATION_ALIASES } from "./situationAliases";
import type { SituationData } from "./types";

const situationsPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../public/content/en/situations.json",
);

const situationsRaw: unknown = JSON.parse(readFileSync(situationsPath, "utf8"));
const SITUATION_DATA = situationsContentSchema.parse(situationsRaw);

function requireSituation(
  situations: Record<string, SituationData>,
  id: string,
): SituationData {
  const situation = situations[id];
  if (!situation) {
    throw new Error(`Missing situation fixture: ${id}`);
  }
  return situation;
}

describe("resolveSituation", () => {
  it("returns the canonical situation for a direct id", () => {
    const door = requireSituation(SITUATION_DATA, "door");
    const resolved = resolveSituation(SITUATION_DATA, "door", "en");

    expect(resolved).toEqual({
      situation: door,
      title: door.title,
      canonicalId: "door",
    });
  });

  it("resolves every canonical id to itself", () => {
    for (const id of [
      "door",
      "public",
      "work",
      "vehicle",
      "detained",
      "help",
    ] as const) {
      const situation = requireSituation(SITUATION_DATA, id);
      const resolved = resolveSituation(SITUATION_DATA, id, "en");

      expect(resolved?.canonicalId).toBe(id);
      expect(resolved?.situation).toBe(situation);
      expect(resolved?.title).toBe(situation.title);
      expect(resolved?.note).toBeUndefined();
    }
  });

  it("maps a non-canonical situation id through its context", () => {
    const situations: Record<string, SituationData> = {
      ...SITUATION_DATA,
      trafficStop: {
        ...requireSituation(SITUATION_DATA, "vehicle"),
        title: "Traffic stop alias content",
        context: "vehicle",
      },
    };

    const resolved = resolveSituation(situations, "trafficStop", "en");

    expect(resolved).toEqual({
      situation: situations.trafficStop,
      title: "Traffic stop alias content",
      canonicalId: "vehicle",
    });
  });

  it("resolves a language-specific alias to the mapped canonical situation", () => {
    const alias = SITUATION_ALIASES.en?.airport;
    const publicSituation = requireSituation(SITUATION_DATA, "public");
    if (!alias) {
      throw new Error("Missing English airport alias");
    }

    const resolved = resolveSituation(SITUATION_DATA, "airport", "en");

    expect(resolved).toEqual({
      situation: publicSituation,
      title: alias.title,
      note: alias.note,
      canonicalId: "public",
    });
  });

  it("uses the alias title for the requested language", () => {
    const alias = SITUATION_ALIASES.es?.traffic;
    if (!alias) {
      throw new Error("Missing Spanish traffic alias");
    }

    const resolved = resolveSituation(SITUATION_DATA, "traffic", "es");

    expect(resolved?.title).toBe(alias.title);
    expect(resolved?.canonicalId).toBe("vehicle");
    expect(resolved?.situation).toBe(requireSituation(SITUATION_DATA, "vehicle"));
  });

  it("returns null for an unknown id", () => {
    expect(resolveSituation(SITUATION_DATA, "not-a-situation", "en")).toBeNull();
  });

  it("returns null when an alias maps to a missing canonical situation", () => {
    expect(resolveSituation({}, "airport", "en")).toBeNull();
  });

  it("returns null when the id is not a known alias", () => {
    expect(resolveSituation(SITUATION_DATA, "missing-alias", "en")).toBeNull();
  });
});
