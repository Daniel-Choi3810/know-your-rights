import { useLanguage } from "@/context/LanguageContext";
import {
  LANGUAGE_META,
  SUPPORTED_LANGS,
  type SupportedLang,
} from "@/lib/content";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Check, ChevronDown } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "preact/hooks";

export function LanguageSwitcher() {
  const { lang, setLanguage } = useLanguage();
  const t = useT();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const current = LANGUAGE_META[lang];

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSelect = useCallback(
    (newLang: SupportedLang) => {
      setLanguage(newLang);
      setIsOpen(false);
      triggerRef.current?.focus();
    },
    [setLanguage],
  );

  return (
    <div ref={containerRef} className="relative">
      {/* Trigger button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={t("lang.label")}
        className={cn(
          "flex items-center gap-1.5",
          "px-2 py-1.5 rounded-lg",
          "border border-border/60 bg-background",
          "text-sm font-medium text-foreground",
          "transition-colors motion-reduce:transition-none",
          "hover:bg-muted/40 active:bg-muted/60",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-primary focus-visible:ring-offset-2",
        )}
      >
        <span aria-hidden="true">{current.flag}</span>
        <span className="text-xs font-semibold">{current.label}</span>
        <ChevronDown
          className={cn(
            "h-3 w-3 text-muted-foreground",
            "transition-transform duration-200 motion-reduce:transition-none",
            isOpen && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown */}
      <div
        role="listbox"
        aria-label={t("lang.label")}
        aria-activedescendant={isOpen ? `lang-option-${lang}` : undefined}
        aria-hidden={!isOpen}
        className={cn(
          "absolute end-0 top-full mt-1 z-50",
          "min-w-35 rounded-lg",
          "border border-border/60 bg-background shadow-lg",
          "py-1",
          "transition-all duration-150 motion-reduce:transition-none",
          "ltr:origin-top-right rtl:origin-top-left",
          isOpen
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none",
        )}
      >
        {SUPPORTED_LANGS.map((optionLang) => {
          const meta = LANGUAGE_META[optionLang];
          const isSelected = lang === optionLang;

          return (
            <button
              key={optionLang}
              id={`lang-option-${optionLang}`}
              type="button"
              role="option"
              aria-selected={isSelected}
              tabIndex={isOpen ? 0 : -1}
              onClick={() => handleSelect(optionLang)}
              className={cn(
                "w-full flex items-center gap-2.5 px-3 py-2",
                "text-sm text-start",
                "transition-colors motion-reduce:transition-none",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-inset focus-visible:ring-primary",
                isSelected
                  ? "bg-primary/8 text-foreground"
                  : "text-foreground hover:bg-muted/40",
              )}
            >
              <span aria-hidden="true" className="text-base leading-none">
                {meta.flag}
              </span>
              <span className="flex-1 font-medium">{meta.nativeName}</span>
              {isSelected && (
                <Check
                  className="h-4 w-4 text-primary shrink-0"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
