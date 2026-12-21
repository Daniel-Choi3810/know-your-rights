import { createContext } from "preact";
import { useContext, useState, useCallback, useEffect } from "preact/hooks";
import type { ComponentChildren } from "preact";
import { trackEvent } from "@/lib/analytics";
import {
  getLang,
  getLangDir,
  parseLangParam,
  setLang as persistLang,
  type SupportedLang,
} from "@/lib/content";

interface LanguageContextValue {
  lang: SupportedLang;
  setLanguage: (lang: SupportedLang) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function resolveInitialLang(): SupportedLang {
  if (typeof window === "undefined") {
    return getLang();
  }

  const queryLang = parseLangParam(window.location.search);
  if (queryLang) {
    persistLang(queryLang);
    return queryLang;
  }

  return getLang();
}

export function LanguageProvider({ children }: { children: ComponentChildren }) {
  const [lang, setLangState] = useState<SupportedLang>(resolveInitialLang);

  const setLanguage = useCallback((newLang: SupportedLang) => {
    persistLang(newLang);
    setLangState(newLang);
    trackEvent("language_switched", { lang: newLang });
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = getLangDir(lang);
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
