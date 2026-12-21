import { describe, expect, it } from "vitest";

import { SITE_ORIGIN } from "./seo";
import { buildShareUrl } from "./share";

describe("buildShareUrl", () => {
  it("omits ?lang= for English", () => {
    expect(buildShareUrl("/situations/door", "en")).toBe(
      `${SITE_ORIGIN}/situations/door`,
    );
    expect(buildShareUrl("/", "en")).toBe(`${SITE_ORIGIN}/`);
  });

  it.each(["es", "zh", "ko", "vi"] as const)(
    "appends ?lang=%s for non-English languages",
    (lang) => {
      expect(buildShareUrl("/situations/door", lang)).toBe(
        `${SITE_ORIGIN}/situations/door?lang=${lang}`,
      );
    },
  );

  it("normalizes trailing slashes before building the URL", () => {
    expect(buildShareUrl("/situations/door/", "en")).toBe(
      `${SITE_ORIGIN}/situations/door`,
    );
    expect(buildShareUrl("/situations/door/", "es")).toBe(
      `${SITE_ORIGIN}/situations/door?lang=es`,
    );
    expect(buildShareUrl("/qr///", "vi")).toBe(`${SITE_ORIGIN}/qr?lang=vi`);
  });
});
