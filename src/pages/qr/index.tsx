import { PageLayout } from "@/components/Layout/PageLayout";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";
import { useT } from "@/lib/i18n";
import { ROUTES } from "@/lib/routes";

export default function QrPage() {
  const t = useT();
  const { lang } = useLanguage();

  return (
    <PageLayout>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 py-8 text-center sm:max-w-2xl sm:px-6">
        <h1 className="text-xl font-semibold">{t("qr.title")}</h1>
        <p className="mt-2 text-sm">
          <strong>
            <i>{t("qr.tagline")}</i>
          </strong>
        </p>

        <img
          src="/qr/qr-code.png"
          alt={t("qr.imageAlt")}
          className="mx-auto mt-6 w-full max-w-[320px] h-auto"
        />

        <p className="mt-4 text-sm text-muted-foreground">{t("qr.scanHint")}</p>

        <a
          href={ROUTES.home}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-black px-5 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          {t("qr.openApp")}
        </a>

        <a
          href="/qr/qr-code.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-sm underline"
          onClick={() => {
            trackEvent("qr_pdf_downloaded", { lang });
          }}
        >
          {t("qr.downloadPdf")}
        </a>

        <section className="mt-8 border-t border-border/50 pt-6 text-left mx-auto max-w-[420px]">
          <h2 className="text-sm font-semibold text-center">
            {t("qr.saveAsApp")}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground text-center">
            {t("qr.saveAsAppHint")}
          </p>

          <div className="mt-4">
            <div className="text-sm font-semibold">{t("qr.iphone")}</div>
            <ol className="mt-2 list-decimal list-inside text-sm space-y-1">
              <li>{t("qr.iphone.safari")}</li>
              <li>{t("qr.iphone.share")}</li>
              <li>
                <em>{t("qr.iphone.addToHome")}</em>
              </li>
            </ol>
          </div>

          <div className="mt-4">
            <div className="text-sm font-semibold">{t("qr.android")}</div>
            <ol className="mt-2 list-decimal list-inside text-sm space-y-1">
              <li>{t("qr.android.chrome")}</li>
              <li>{t("qr.android.menu")}</li>
              <li>
                <em>{t("qr.android.addToHome")}</em>
              </li>
            </ol>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
