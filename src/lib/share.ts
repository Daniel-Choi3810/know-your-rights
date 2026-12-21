import type { SupportedLang } from "@/lib/content";
import { absoluteUrl, normalizePathname, SITE_ORIGIN } from "@/lib/seo";

/**
 * Build a canonical absolute share URL for a route and language.
 * English omits `?lang=`; other supported languages append it.
 */
export function buildShareUrl(path: string, lang: SupportedLang): string {
  const normalizedPath = normalizePathname(path);
  const canonicalUrl = absoluteUrl(normalizedPath, SITE_ORIGIN);

  if (lang === "en") {
    return canonicalUrl;
  }

  const url = new URL(canonicalUrl);
  url.searchParams.set("lang", lang);
  return url.toString();
}
