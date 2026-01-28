/**
 * Text size utilities for accessibility.
 * Large text is the default (and only) size for better readability.
 */

export type TextSizeVariant = "heading" | "title" | "body" | "caption";

const TEXT_SIZE_MAP: Record<TextSizeVariant, string> = {
  heading: "text-2xl",
  title: "text-xl",
  body: "text-lg",
  caption: "text-base",
};

/**
 * Returns the text size class for the given variant.
 * Uses large text sizes by default for better accessibility.
 * @param variant - The text size variant
 * @param _isLargeText - Deprecated, kept for backwards compatibility
 */
export function getTextSizeClass(
  variant: TextSizeVariant,
  _isLargeText?: boolean
): string {
  return TEXT_SIZE_MAP[variant];
}
