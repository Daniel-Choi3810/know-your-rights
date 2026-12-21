import { describe, expect, it } from "vitest";

import { parseLangParam, SUPPORTED_LANGS } from "./content";

describe("parseLangParam", () => {
  it.each(SUPPORTED_LANGS)("returns supported language %s", (lang) => {
    expect(parseLangParam(`?lang=${lang}`)).toBe(lang);
    expect(parseLangParam(`lang=${lang}`)).toBe(lang);
  });

  it("accepts uppercase codes and surrounding whitespace", () => {
    expect(parseLangParam("?lang=ES")).toBe("es");
    expect(parseLangParam("?lang= Zh ")).toBe("zh");
    expect(parseLangParam("?lang=%20KO%20")).toBe("ko");
  });

  it("returns null for invalid language codes", () => {
    expect(parseLangParam("?lang=fr")).toBeNull();
    expect(parseLangParam("?lang=english")).toBeNull();
    expect(parseLangParam("?lang=en-US")).toBeNull();
    expect(parseLangParam("?lang=")).toBeNull();
  });

  it("returns null when the query is empty or missing lang", () => {
    expect(parseLangParam("")).toBeNull();
    expect(parseLangParam("?")).toBeNull();
    expect(parseLangParam("?foo=es")).toBeNull();
    expect(parseLangParam("?language=es")).toBeNull();
  });
});
