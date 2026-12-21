import { RightsCardSurface } from "@/components/RightsCardSurface";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";
import { useT } from "@/lib/i18n";
import {
  getRightsCardQrSrc,
  saveRightsCardPng,
} from "@/lib/rightsCardExport";
import { cn } from "@/lib/utils";
import { useState } from "preact/hooks";

export function WalletRightsCardSection() {
  const t = useT();
  const { lang } = useLanguage();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [fallbackImageUrl, setFallbackImageUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSaveImage = async () => {
    if (saving) return;
    setSaving(true);
    setFallbackImageUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return null;
    });

    try {
      const result = await saveRightsCardPng({
        lang,
        instruction: t("rightsCard.showInstruction"),
      });

      if (result.status === "cancelled") {
        return;
      }

      trackEvent("rights_card_exported", { lang, method: "png" });
      setStatusMessage(t("walletCard.saved"));

      if (result.status === "fallback") {
        setFallbackImageUrl(result.imageUrl);
        setStatusMessage(t("walletCard.pressAndHold"));
      }
    } catch {
      setStatusMessage(t("walletCard.pressAndHold"));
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

        <div className="border-4 border-black bg-white">
          <RightsCardSurface />
        </div>

        <div className="mt-4 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              void handleSaveImage();
            }}
            className={cn(
              "w-full min-h-14 h-14 px-4",
              "bg-black text-white font-bold text-lg",
              "border-2 border-black rounded-md",
              "focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-black focus-visible:ring-offset-2",
            )}
          >
            {t("walletCard.saveImage")}
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className={cn(
              "w-full min-h-14 h-14 px-4",
              "bg-white text-black font-bold text-lg",
              "border-2 border-black rounded-md",
              "focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-black focus-visible:ring-offset-2",
            )}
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
              className="w-full h-auto border-4 border-black"
            />
            <p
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
          <RightsCardSurface />
        </div>
        <div className="wallet-print-card">
          <RightsCardSurface />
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
