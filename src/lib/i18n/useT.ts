import { useCallback } from "preact/hooks";
import { useLanguage } from "@/context/LanguageContext";
import { t, type TranslationKey } from "./translations";

/**
 * Returns a translation function bound to the current language.
 * Components calling useT() re-render when language changes.
 */
export function useT(): (key: TranslationKey) => string {
  const { lang } = useLanguage();
  return useCallback((key: TranslationKey) => t(lang, key), [lang]);
}
