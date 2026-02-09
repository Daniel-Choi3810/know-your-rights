import { createContext } from "preact";
import { useContext, useState, useCallback, useEffect } from "preact/hooks";
import type { ComponentChildren } from "preact";
import {
  getLang,
  getLangDir,
  setLang as persistLang,
  type SupportedLang,
} from "@/lib/content";

interface LanguageContextValue {
  lang: SupportedLang;
  setLanguage: (lang: SupportedLang) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ComponentChildren }) {
  const [lang, setLangState] = useState<SupportedLang>(getLang());

  const setLanguage = useCallback((newLang: SupportedLang) => {
    persistLang(newLang);
    setLangState(newLang);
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
