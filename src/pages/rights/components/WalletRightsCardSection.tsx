import { RightsCardSurface } from "@/components/RightsCardSurface";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";
import { useT } from "@/lib/i18n";
import {
  getRightsCardQrSrc,
  saveRightsCardPng,
} from "@/lib/rightsCardExport";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "preact/hooks";

export function WalletRightsCardSection() {
  const t = useT();
  const { lang } = useLanguage();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [fallbackImageUrl, setFallbackImageUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const fallbackImageUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (fallbackImageUrlRef.current) {
        URL.revokeObjectURL(fallbackImageUrlRef.current);
        fallbackImageUrlRef.current = null;
      }
      document.body.classList.remove("printing-wallet-card");
    };
  }, []);

  const replaceFallbackImage = (nextUrl: string | null) => {
    if (fallbackImageUrlRef.current) {
      URL.revokeObjectURL(fallbackImageUrlRef.current);
    }
    fallbackImageUrlRef.current = nextUrl;
    setFallbackImageUrl(nextUrl);
  };

  const handleSaveImage = async () => {
    if (saving) return;
    setSaving(true);
    replaceFallbackImage(null);
    setStatusMessage(null);

    try {
      const result = await saveRightsCardPng({
        lang,
        instruction: t("rightsCard.showInstruction"),
      });

      if (result.status === "cancelled") {
        return;
      }

      if (result.status === "saved") {
        trackEvent("rights_card_exported", { lang, method: "png" });
        setStatusMessage(t("walletCard.saved"));
        return;
      }

      replaceFallbackImage(result.imageUrl);
    } catch {
      setStatusMessage(t("walletCard.saveFailed"));
    } finally {
      setSaving(false);
    }
  };

  const handlePrint = () => {
    trackEvent("rights_card_exported", { lang, method: "print" });
    document.body.classList.add("printing-wallet-card");
    const cleanup = () => {
      document.body.classList.remove("printing-wallet-card");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
  };

  return (
    <>
      <section
        id="wallet-card"
        className="wallet-card-screen mt-8 mb-4 scroll-mt-24"
        aria-labelledby="wallet-card-heading"
      >
        <h2
          id="wallet-card-heading"
          className="text-xl font-bold text-foreground mb-3"
        >
          {t("walletCard.heading")}
        </h2>

        <div className="bg-white" style={{ border: "2px solid #CBD5E1" }}>
          <RightsCardSurface variant="export" />
        </div>

        <div className="mt-4 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              void handleSaveImage();
            }}
            className={cn(
              "w-full min-h-14 h-14 px-4",
              "font-bold text-lg rounded-md border-2",
              "focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-[#1E293B] focus-visible:ring-offset-2",
            )}
            style={{
              background: "#1E293B",
              color: "#ffffff",
              borderColor: "#1E293B",
            }}
          >
            {t("walletCard.saveImage")}
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className={cn(
              "w-full min-h-14 h-14 px-4",
              "font-bold text-lg rounded-md border-2",
              "focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-[#1E293B] focus-visible:ring-offset-2",
            )}
            style={{
              background: "#F1F5F9",
              color: "#1E293B",
              borderColor: "#CBD5E1",
            }}
          >
            {t("walletCard.printCard")}
          </button>
        </div>

        {statusMessage && (
          <p
            role="status"
            className="mt-3 text-base font-medium text-foreground"
            lang={lang}
            style={{
              lineHeight: lang === "zh" || lang === "vi" ? 1.5 : undefined,
              wordBreak: lang === "ko" ? "keep-all" : undefined,
            }}
          >
            {statusMessage}
          </p>
        )}

        {fallbackImageUrl && (
          <div className="mt-3">
            <img
              src={fallbackImageUrl}
              alt={t("walletCard.previewAlt")}
              className="w-full h-auto"
              style={{ border: "2px solid #CBD5E1" }}
            />
            <p
              role="status"
              className="mt-2 text-base font-medium"
              lang={lang}
              style={{
                lineHeight: lang === "zh" || lang === "vi" ? 1.5 : undefined,
                wordBreak: lang === "ko" ? "keep-all" : undefined,
              }}
            >
              {t("walletCard.pressAndHold")}
            </p>
          </div>
        )}
      </section>

      <div className="wallet-print-sheet" aria-hidden="true">
        <div className="wallet-print-card">
          <RightsCardSurface variant="export" />
        </div>
        <div className="wallet-print-card">
          <RightsCardSurface variant="export" />
        </div>
        <img
          className="wallet-print-qr"
          src={getRightsCardQrSrc(lang)}
          alt={t("walletCard.qrAlt")}
        />
      </div>
    </>
  );
}
