import { describe, expect, it } from "vitest";

import { SUPPORTED_LANGS } from "@/lib/content";
import { translations, type TranslationKey } from "./translations";

const translationKeys = Object.keys(translations.en) as TranslationKey[];

describe("translations", () => {
  it.each(SUPPORTED_LANGS)(
    "includes every TranslationKey for %s",
    (lang) => {
      const langKeys = Object.keys(translations[lang]);

      expect(langKeys).toHaveLength(translationKeys.length);
      expect([...langKeys].sort()).toEqual([...translationKeys].sort());

      for (const key of translationKeys) {
        expect(
          Object.prototype.hasOwnProperty.call(translations[lang], key),
          `${lang} is missing ${key}`,
        ).toBe(true);
        expect(typeof translations[lang][key]).toBe("string");
      }
    },
  );

  it.each(SUPPORTED_LANGS)(
    "has non-empty trimmed values for %s",
    (lang) => {
      for (const key of translationKeys) {
        const value = translations[lang][key];

        expect(value.length, `${lang}.${key} is empty`).toBeGreaterThan(0);
        expect(value, `${lang}.${key} has leading or trailing whitespace`).toBe(
          value.trim(),
        );
      }
    },
  );
});
