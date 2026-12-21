import type { SupportedLang } from "@/lib/content";
import {
  RIGHTS_CARD_CONTENT,
  splitRightsCardBullet,
  type RightsCardTextRun,
} from "@/lib/constants/rightsCard";

export const RIGHTS_CARD_WIDTH_IN = 3.5;
export const RIGHTS_CARD_HEIGHT_IN = 2.25;
export const RIGHTS_CARD_DPI = 300;
export const RIGHTS_CARD_WIDTH_PX = 1050;
export const RIGHTS_CARD_HEIGHT_PX = 675;

export const RIGHTS_CARD_LAYOUT = {
  widthPx: RIGHTS_CARD_WIDTH_PX,
  heightPx: RIGHTS_CARD_HEIGHT_PX,
  dpi: RIGHTS_CARD_DPI,
  widthIn: RIGHTS_CARD_WIDTH_IN,
  heightIn: RIGHTS_CARD_HEIGHT_IN,
  stripHeightPx: 86,
  paddingXPx: 36,
  titleTopPx: 136,
  titleSizePx: 32,
  bulletSizePx: 28,
  bulletLineHeightPx: 34,
  footerDividerYPx: 548,
  siteSizePx: 22,
  footerSizePx: 16,
  disclaimerSizePx: 15,
} as const;

export const RIGHTS_CARD_COLORS = {
  strip: "#F1F5F9",
  ink: "#1E293B",
  divider: "#CBD5E1",
} as const;

const FONT_STACK =
  '"Noto Sans CJK SC", "Noto Sans CJK KR", "Noto Sans", "WenQuanYi Micro Hei", system-ui, sans-serif';

export type RightsCardSaveResult =
  | { readonly status: "saved" }
  | { readonly status: "cancelled" }
  | { readonly status: "fallback"; readonly imageUrl: string };

export function getRightsCardFilename(lang: SupportedLang): string {
  return `know-your-rights-wallet-card-${lang}.png`;
}

export function getRightsCardQrSrc(lang: SupportedLang): string {
  return `/qr/qr-${lang}.png`;
}

export function getInstructionLineHeight(lang: SupportedLang): number {
  return lang === "zh" || lang === "vi" ? 1.5 : 1.25;
}

function instructionFont(sizePx: number): string {
  return `700 ${sizePx}px ${FONT_STACK}`;
}

function wrapInstruction(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  lang: SupportedLang,
): string[] {
  if (lang === "zh") {
    const lines: string[] = [];
    let current = "";
    for (const char of text) {
      const next = current + char;
      if (current !== "" && ctx.measureText(next).width > maxWidth) {
        lines.push(current);
        current = char;
      } else {
        current = next;
      }
    }
    if (current !== "") lines.push(current);
    return lines;
  }

  const words = text.split(/\s+/).filter((word) => word.length > 0);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const next = current === "" ? word : `${current} ${word}`;
    if (current !== "" && ctx.measureText(next).width > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }

  if (current !== "") lines.push(current);
  return lines.length > 0 ? lines : [text];
}

function wrapRuns(
  ctx: CanvasRenderingContext2D,
  runs: readonly RightsCardTextRun[],
  maxWidth: number,
  regularFont: string,
  boldFont: string,
): RightsCardTextRun[][] {
  const words: RightsCardTextRun[] = [];

  for (const run of runs) {
    const parts = run.text.split(/(\s+)/);
    for (const part of parts) {
      if (part.length === 0) continue;
      words.push({ text: part, strong: run.strong });
    }
  }

  const lines: RightsCardTextRun[][] = [];
  let current: RightsCardTextRun[] = [];
  let currentWidth = 0;

  const measure = (run: RightsCardTextRun): number => {
    ctx.font = run.strong ? boldFont : regularFont;
    return ctx.measureText(run.text).width;
  };

  for (const word of words) {
    const isSpace = /^\s+$/.test(word.text);
    const width = measure(word);

    if (!isSpace && current.length > 0 && currentWidth + width > maxWidth) {
      while (current.length > 0 && /^\s+$/.test(current[current.length - 1]?.text ?? "")) {
        current.pop();
      }
      if (current.length > 0) lines.push(current);
      current = [word];
      currentWidth = width;
      continue;
    }

    current.push(word);
    currentWidth += width;
  }

  if (current.length > 0) lines.push(current);
  return lines;
}

function drawRuns(
  ctx: CanvasRenderingContext2D,
  runs: readonly RightsCardTextRun[],
  x: number,
  y: number,
  regularFont: string,
  boldFont: string,
): void {
  let cursor = x;
  for (const run of runs) {
    ctx.font = run.strong ? boldFont : regularFont;
    ctx.fillStyle = RIGHTS_CARD_COLORS.ink;
    ctx.fillText(run.text, cursor, y);
    cursor += ctx.measureText(run.text).width;
  }
}

export function drawRightsCardOnCanvas(
  ctx: CanvasRenderingContext2D,
  options: { readonly lang: SupportedLang; readonly instruction: string },
): void {
  const { lang, instruction } = options;
  const {
    widthPx,
    heightPx,
    stripHeightPx,
    paddingXPx,
    titleSizePx,
    bulletSizePx,
    bulletLineHeightPx,
    footerDividerYPx,
    siteSizePx,
    footerSizePx,
    disclaimerSizePx,
  } = RIGHTS_CARD_LAYOUT;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, widthPx, heightPx);

  ctx.fillStyle = RIGHTS_CARD_COLORS.strip;
  ctx.fillRect(0, 0, widthPx, stripHeightPx);

  const instructionSize = 30;
  ctx.font = instructionFont(instructionSize);
  ctx.fillStyle = RIGHTS_CARD_COLORS.ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const instructionLines = wrapInstruction(
    ctx,
    instruction,
    widthPx - paddingXPx * 2,
    lang,
  );
  const instructionLeading = instructionSize * getInstructionLineHeight(lang);
  const instructionBlockHeight = instructionLines.length * instructionLeading;
  let instructionY =
    (stripHeightPx - instructionBlockHeight) / 2 + instructionLeading / 2;
  for (const line of instructionLines) {
    ctx.fillText(line, widthPx / 2, instructionY);
    instructionY += instructionLeading;
  }

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = RIGHTS_CARD_COLORS.ink;
  ctx.font = `800 ${titleSizePx}px ${FONT_STACK}`;
  ctx.textAlign = "center";
  ctx.fillText(RIGHTS_CARD_CONTENT.title, widthPx / 2, RIGHTS_CARD_LAYOUT.titleTopPx);

  const regularBullet = `500 ${bulletSizePx}px ${FONT_STACK}`;
  const boldBullet = `800 ${bulletSizePx}px ${FONT_STACK}`;
  const bulletMaxWidth = widthPx - paddingXPx * 2 - 28;
  let bulletY = RIGHTS_CARD_LAYOUT.titleTopPx + 38;

  ctx.textAlign = "left";
  for (const bullet of RIGHTS_CARD_CONTENT.bullets) {
    const lines = wrapRuns(
      ctx,
      splitRightsCardBullet(bullet),
      bulletMaxWidth,
      regularBullet,
      boldBullet,
    );
    ctx.font = regularBullet;
    ctx.fillStyle = RIGHTS_CARD_COLORS.ink;
    ctx.fillText("•", paddingXPx, bulletY);
    for (const line of lines) {
      drawRuns(ctx, line, paddingXPx + 28, bulletY, regularBullet, boldBullet);
      bulletY += bulletLineHeightPx;
    }
    bulletY += 6;
  }

  ctx.strokeStyle = RIGHTS_CARD_COLORS.divider;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(paddingXPx, footerDividerYPx);
  ctx.lineTo(widthPx - paddingXPx, footerDividerYPx);
  ctx.stroke();

  ctx.fillStyle = RIGHTS_CARD_COLORS.ink;
  ctx.textAlign = "center";
  ctx.font = `700 ${siteSizePx}px ${FONT_STACK}`;
  ctx.fillText(RIGHTS_CARD_CONTENT.site, widthPx / 2, footerDividerYPx + 32);

  ctx.font = `500 ${footerSizePx}px ${FONT_STACK}`;
  wrapInstruction(ctx, RIGHTS_CARD_CONTENT.footer, widthPx - paddingXPx * 2, "en").forEach(
    (line, index) => {
      ctx.fillText(line, widthPx / 2, footerDividerYPx + 58 + index * 20);
    },
  );

  ctx.font = `italic 500 ${disclaimerSizePx}px ${FONT_STACK}`;
  ctx.fillText(RIGHTS_CARD_CONTENT.disclaimer, widthPx / 2, heightPx - 22);
}

export async function renderRightsCardPng(options: {
  readonly lang: SupportedLang;
  readonly instruction: string;
}): Promise<Blob> {
  if (typeof document === "undefined") {
    throw new Error("Rights card export requires a document");
  }

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement("canvas");
  canvas.width = RIGHTS_CARD_WIDTH_PX;
  canvas.height = RIGHTS_CARD_HEIGHT_PX;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D is unavailable");
  }

  drawRightsCardOnCanvas(ctx, options);

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, "image/png");
  });

  if (!blob) {
    throw new Error("Unable to encode rights card PNG");
  }

  return blob;
}

function canSharePngFile(file: File): boolean {
  return (
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    typeof navigator.canShare === "function" &&
    navigator.canShare({ files: [file] })
  );
}

function prefersPressAndHoldFallback(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const iPadOsDesktopUa =
    navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return /iPad|iPhone|iPod/.test(ua) || iPadOsDesktopUa;
}

function triggerFileDownload(blob: Blob, filename: string): boolean {
  if (typeof document === "undefined") return false;

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

export async function saveRightsCardPng(options: {
  readonly lang: SupportedLang;
  readonly instruction: string;
}): Promise<RightsCardSaveResult> {
  const blob = await renderRightsCardPng(options);
  const filename = getRightsCardFilename(options.lang);
  const file = new File([blob], filename, { type: "image/png" });

  if (canSharePngFile(file)) {
    try {
      await navigator.share({ files: [file], title: filename });
      return { status: "saved" };
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return { status: "cancelled" };
      }
    }
  }

  const imageUrl = URL.createObjectURL(blob);

  if (prefersPressAndHoldFallback()) {
    return { status: "fallback", imageUrl };
  }

  try {
    if (triggerFileDownload(blob, filename)) {
      URL.revokeObjectURL(imageUrl);
      return { status: "saved" };
    }
  } catch {
    // Fall through to the press-and-hold image fallback.
  }

  return { status: "fallback", imageUrl };
}
