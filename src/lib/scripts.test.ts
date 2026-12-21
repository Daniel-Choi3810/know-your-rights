import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import {
  CANONICAL_SITUATION_IDS,
  CONTEXT_TO_CANONICAL,
  SCRIPT_REGISTRY,
  getScriptAudioSrc,
  getScriptMeaning,
  isCanonicalSituationId,
  isScriptPhrase,
} from "./scripts";

const audioDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../public/audio/en",
);

describe("SCRIPT_REGISTRY audio slug parity", () => {
  const registryPhrases = Object.keys(SCRIPT_REGISTRY);
  const audioFiles = readdirSync(audioDir).filter((name) =>
    name.endsWith(".mp3"),
  );

  it("maps every registry phrase to an existing English audio file", () => {
    expect(registryPhrases.length).toBeGreaterThan(0);

    for (const phrase of registryPhrases) {
      const src = getScriptAudioSrc(phrase);
      expect(src, `missing audio mapping for: ${phrase}`).toMatch(
        /^\/audio\/en\/.+\.mp3$/,
      );

      const fileName = src?.slice("/audio/en/".length);
      expect(audioFiles).toContain(fileName);
    }
  });

  it("maps every English audio file back to a registry phrase", () => {
    const mappedFiles = new Set(
      registryPhrases.map((phrase) => {
        const src = getScriptAudioSrc(phrase);
        return src?.slice("/audio/en/".length);
      }),
    );

    expect(audioFiles.length).toBe(registryPhrases.length);
    for (const fileName of audioFiles) {
      expect(mappedFiles.has(fileName), `unmapped audio file: ${fileName}`).toBe(
        true,
      );
    }
  });

  it("returns null when a phrase has no audio mapping", () => {
    expect(getScriptAudioSrc("This phrase is not registered.")).toBeNull();
  });
});

describe("getScriptMeaning", () => {
  it("returns null for English because scripts are already English", () => {
    expect(
      getScriptMeaning("I want to speak to a lawyer.", "en"),
    ).toBeNull();
  });

  it("returns the registered translation for a supported language", () => {
    expect(getScriptMeaning("I want to speak to a lawyer.", "es")).toBe(
      "Quiero hablar con un abogado.",
    );
  });

  it("returns null for an unknown phrase", () => {
    expect(getScriptMeaning("This phrase is not registered.", "es")).toBeNull();
  });
});

describe("CONTEXT_TO_CANONICAL", () => {
  it("maps each situation context to a canonical id", () => {
    expect(CONTEXT_TO_CANONICAL).toEqual({
      home: "door",
      public: "public",
      work: "work",
      vehicle: "vehicle",
      custody: "detained",
      witness: "help",
    });
  });
});

describe("isCanonicalSituationId", () => {
  it("accepts every canonical situation id", () => {
    for (const id of CANONICAL_SITUATION_IDS) {
      expect(isCanonicalSituationId(id)).toBe(true);
    }
  });

  it("rejects unknown ids, aliases, and empty strings", () => {
    expect(isCanonicalSituationId("airport")).toBe(false);
    expect(isCanonicalSituationId("home")).toBe(false);
    expect(isCanonicalSituationId("not-a-situation")).toBe(false);
    expect(isCanonicalSituationId("")).toBe(false);
  });
});

describe("isScriptPhrase", () => {
  it("accepts every registered script phrase", () => {
    for (const phrase of Object.keys(SCRIPT_REGISTRY)) {
      expect(isScriptPhrase(phrase)).toBe(true);
    }
  });

  it("rejects unknown phrases", () => {
    expect(isScriptPhrase("This phrase is not registered.")).toBe(false);
    expect(isScriptPhrase("")).toBe(false);
  });
});
