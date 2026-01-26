/**
 * Text size utilities for large text mode accessibility feature.
 */

export type TextSizeVariant = "heading" | "title" | "body" | "caption";

const TEXT_SIZE_MAP: Record<TextSizeVariant, { normal: string; large: string }> = {
  heading: { normal: "text-xl", large: "text-2xl" },
  title: { normal: "text-lg", large: "text-xl" },
  body: { normal: "text-base", large: "text-lg" },
  caption: { normal: "text-sm", large: "text-base" },
};

/**
 * Returns the appropriate text size class based on large text mode.
 */
export function getTextSizeClass(
  variant: TextSizeVariant,
  isLargeText: boolean
): string {
  const sizes = TEXT_SIZE_MAP[variant];
  return isLargeText ? sizes.large : sizes.normal;
}
