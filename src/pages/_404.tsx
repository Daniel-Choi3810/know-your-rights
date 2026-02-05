import { PageLayout } from "@/components/Layout/PageLayout";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";
import { useT } from "@/lib/i18n";

export function NotFoundPage() {
  const { go } = useNavigate();
  const t = useT();

  return (
    <PageLayout>
      <div className="px-4 py-8 space-y-4">
        <h1 className="text-lg font-semibold">{t("notFound.title")}</h1>
        <p className="text-sm text-muted-foreground">
          {t("notFound.description")}
        </p>

        <div className="flex flex-col gap-3 pt-4">
          <button
            type="button"
            onClick={() => go(ROUTES.home)}
            className="w-full min-h-11 px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium transition-colors motion-reduce:transition-none hover:bg-primary/90 active:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {t("notFound.goHome")}
          </button>
          <button
            type="button"
            onClick={() => go(ROUTES.situations)}
            className="w-full min-h-11 px-4 py-2 rounded-md border border-border/50 bg-card text-foreground font-medium transition-colors motion-reduce:transition-none hover:bg-muted/50 active:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {t("notFound.searchSituations")}
          </button>
        </div>
      </div>
    </PageLayout>
  );
}
