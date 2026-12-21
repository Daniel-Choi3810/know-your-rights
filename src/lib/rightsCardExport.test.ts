import { describe, expect, it } from "vitest";

import { SUPPORTED_LANGS } from "./content";
import { splitRightsCardBullet } from "./constants/rightsCard";
import {
  getInstructionLineHeight,
  getRightsCardFilename,
  getRightsCardQrSrc,
  RIGHTS_CARD_DPI,
  RIGHTS_CARD_HEIGHT_IN,
  RIGHTS_CARD_HEIGHT_PX,
  RIGHTS_CARD_LAYOUT,
  RIGHTS_CARD_COLORS,
  RIGHTS_CARD_WIDTH_IN,
  RIGHTS_CARD_WIDTH_PX,
} from "./rightsCardExport";
import { buildShareUrl } from "./share";

describe("rights card export helpers", () => {
  it("uses wallet-card dimensions of 3.5in x 2.25in at 300 DPI", () => {
    expect(RIGHTS_CARD_WIDTH_IN).toBe(3.5);
    expect(RIGHTS_CARD_HEIGHT_IN).toBe(2.25);
    expect(RIGHTS_CARD_DPI).toBe(300);
    expect(RIGHTS_CARD_WIDTH_PX).toBe(1050);
    expect(RIGHTS_CARD_HEIGHT_PX).toBe(675);
    expect(RIGHTS_CARD_WIDTH_IN * RIGHTS_CARD_DPI).toBe(RIGHTS_CARD_WIDTH_PX);
    expect(RIGHTS_CARD_HEIGHT_IN * RIGHTS_CARD_DPI).toBe(RIGHTS_CARD_HEIGHT_PX);
    expect(RIGHTS_CARD_LAYOUT.widthPx).toBe(1050);
    expect(RIGHTS_CARD_LAYOUT.heightPx).toBe(675);
    expect(RIGHTS_CARD_LAYOUT.titleTopPx).toBeGreaterThan(RIGHTS_CARD_LAYOUT.stripHeightPx);
    expect(RIGHTS_CARD_LAYOUT.footerDividerYPx).toBeLessThan(RIGHTS_CARD_LAYOUT.heightPx);
    expect(RIGHTS_CARD_COLORS).toEqual({
      strip: "#F1F5F9",
      ink: "#1E293B",
      divider: "#CBD5E1",
    });
  });

  it.each(SUPPORTED_LANGS)("builds a language-specific PNG filename for %s", (lang) => {
    expect(getRightsCardFilename(lang)).toBe(
      `know-your-rights-wallet-card-${lang}.png`,
    );
  });

  it.each(SUPPORTED_LANGS)("points print QR assets at the static %s file", (lang) => {
    expect(getRightsCardQrSrc(lang)).toBe(`/qr/qr-${lang}.png`);
    expect(buildShareUrl("/", lang)).toBe(
      lang === "en"
        ? "https://knowyourrights.guide/"
        : `https://knowyourrights.guide/?lang=${lang}`,
    );
  });

  it("uses relaxed instruction leading for Chinese and Vietnamese", () => {
    expect(getInstructionLineHeight("zh")).toBe(1.5);
    expect(getInstructionLineHeight("vi")).toBe(1.5);
    expect(getInstructionLineHeight("en")).toBe(1.25);
    expect(getInstructionLineHeight("ko")).toBe(1.25);
  });

  it("marks SILENT, NOT, and ATTORNEY as bold runs", () => {
    expect(splitRightsCardBullet("I am choosing to remain SILENT.")).toEqual([
      { text: "I am choosing to remain ", strong: false },
      { text: "SILENT", strong: true },
      { text: ".", strong: false },
    ]);
    expect(
      splitRightsCardBullet(
        "I do NOT consent to any search of my person, my belongings, or my home.",
      ),
    ).toContainEqual({ text: "NOT", strong: true });
    expect(
      splitRightsCardBullet(
        "If I am not free to leave, I wish to invoke my right to an ATTORNEY before answering any questions.",
      ),
    ).toContainEqual({ text: "ATTORNEY", strong: true });
    expect(
      splitRightsCardBullet(
        "I will not sign anything without first consulting an attorney.",
      ).every((run) => !run.strong),
    ).toBe(true);
  });
});
