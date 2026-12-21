import { AppHeader, TopSegmentedNav } from "@/components/TopNav";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { useT } from "@/lib/i18n";
import { ROUTES } from "@/lib/routes";
import type { ComponentChildren } from "preact";

interface PageLayoutProps {
  children: ComponentChildren;
}

/**
 * PageLayout provides consistent page structure with persistent top navigation.
 *
 * Features:
 * - Persistent app header with title and trust badge
 * - Top segmented nav for primary tabs (Home, Situations, Rights)
 * - Footer with disclaimer and link to about page
 * - Proper padding with safe area support for iOS devices
 */
export function PageLayout({ children }: PageLayoutProps) {
  const t = useT();
  const { go, path } = useNavigate();
  const isAboutPage = path === ROUTES.about;

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground font-sans">
      {/* Persistent top navigation */}
      <div className="app-chrome sticky top-0 z-20 pt-[env(safe-area-inset-top)] bg-background">
        <AppHeader />
        <TopSegmentedNav />
      </div>

      {/* Content wrapper */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {children}
      </div>

      {/* Footer with disclaimer - hidden on about page */}
      {!isAboutPage && (
        <footer className="app-chrome flex flex-col items-center px-8 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <p className="text-center text-xs text-muted-foreground">
            {t("footer.educational")}{" "}
          </p>
          <button
            type="button"
            onClick={() => go(ROUTES.about)}
            className="underline underline-offset-2 hover:text-foreground transition-colors motion-reduce:transition-none"
            aria-label={t("footer.notLegalAdvice")}
          >
            <p className="text-center text-xs text-muted-foreground">
              {t("footer.notLegalAdvice")}
            </p>
          </button>{" "}
          <p className="text-center text-xs text-muted-foreground">
            {t("footer.lawsVary")}
          </p>
        </footer>
      )}
    </div>
  );
}
