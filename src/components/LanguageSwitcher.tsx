import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import type { SupportedLang } from "@/lib/content";
import { useT } from "@/lib/i18n";

const OPTIONS: { lang: SupportedLang; label: string }[] = [
  { lang: "en", label: "EN" },
  { lang: "es", label: "ES" },
];

export function LanguageSwitcher() {
  const { lang, setLanguage } = useLanguage();
  const t = useT();

  return (
    <div
      role="radiogroup"
      aria-label={t("lang.label")}
      className="inline-flex rounded-full border border-2 overflow-hidden"
    >
      {OPTIONS.map(({ lang: optionLang, label }) => (
        <button
          key={optionLang}
          type="button"
          role="radio"
          aria-checked={lang === optionLang}
          onClick={() => setLanguage(optionLang)}
          className={cn(
            "px-2 py-1 text-xs font-medium min-h-0! min-w-0!",
            "transition-colors motion-reduce:transition-none",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-primary focus-visible:ring-offset-2",
            lang === optionLang
              ? "bg-primary text-primary-foreground"
              : "bg-background text-muted-foreground hover:bg-muted/50",
          )}
        >
          <span
            className={cn(
              "font-semibold",
              lang === optionLang
                ? ""
                : "bg-background text-muted-foreground hover:bg-muted/50",
            )}
          >
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}
