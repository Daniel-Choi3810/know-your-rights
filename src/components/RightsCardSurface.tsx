import { useLanguage } from "@/context/LanguageContext";
import {
  RIGHTS_CARD_CONTENT,
  splitRightsCardBullet,
} from "@/lib/constants/rightsCard";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export type RightsCardSurfaceVariant = "modal" | "export";

interface RightsCardSurfaceProps {
  className?: string;
  variant?: RightsCardSurfaceVariant;
}

const INK = "#1E293B";

export function RightsCardSurface({
  className,
  variant = "export",
}: RightsCardSurfaceProps) {
  const { lang } = useLanguage();
  const t = useT();
  const relaxedLeading = lang === "zh" || lang === "vi";
  const isModal = variant === "modal";

  return (
    <article
      className={cn("rights-card-surface", className)}
      data-rights-card-surface=""
      data-rights-card-variant={variant}
      style={{
        aspectRatio: "3.5 / 2.25",
        width: "100%",
        height: "100%",
        background: "#ffffff",
        color: INK,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      {!isModal && (
        <div
          className="rights-card-instruction"
          lang={lang}
          style={{
            background: "#F1F5F9",
            color: INK,
            fontWeight: 700,
            textAlign: "center",
            padding: "0.28em 0.5em",
            fontSize: "3.15cqw",
            lineHeight: relaxedLeading ? 1.5 : 1.25,
            wordBreak: lang === "ko" ? "keep-all" : "normal",
            overflowWrap: lang === "ko" ? "normal" : "break-word",
          }}
        >
          {t("rightsCard.showInstruction")}
        </div>
      )}

      <div
        className="rights-card-body"
        lang="en"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          padding: isModal ? "0.45em 0.6em 0.4em" : "0.32em 0.55em 0.28em",
        }}
      >
        <h2
          className="rights-card-title"
          style={{
            margin: 0,
            fontWeight: 800,
            textTransform: "uppercase",
            textAlign: "center",
            letterSpacing: "0.01em",
            lineHeight: 1.15,
            fontSize: isModal ? "4.1cqw" : "3.35cqw",
            color: INK,
          }}
        >
          {RIGHTS_CARD_CONTENT.title}
        </h2>

        <ul
          className="rights-card-bullets"
          style={{
            listStyle: "none",
            margin: "0.28em 0 0",
            padding: 0,
            display: "flex",
            flexDirection: "column",
            gap: isModal ? "0.22em" : "0.12em",
            flex: 1,
            minHeight: 0,
          }}
        >
          {RIGHTS_CARD_CONTENT.bullets.map((bullet) => (
            <li
              key={bullet}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.35em",
                fontWeight: 500,
                lineHeight: 1.2,
                fontSize: isModal ? "3.35cqw" : "2.85cqw",
                color: INK,
              }}
            >
              <span aria-hidden="true" style={{ flexShrink: 0, marginTop: "0.1em" }}>
                &bull;
              </span>
              <span>
                {splitRightsCardBullet(bullet).map((run, index) =>
                  run.strong ? (
                    <strong key={`${bullet}-${index}`}>{run.text}</strong>
                  ) : (
                    <span key={`${bullet}-${index}`}>{run.text}</span>
                  ),
                )}
              </span>
            </li>
          ))}
        </ul>

        {isModal ? (
          <p
            className="rights-card-protections"
            style={{
              margin: "0.28em 0 0",
              textAlign: "center",
              fontSize: "2.35cqw",
              lineHeight: 1.25,
              color: INK,
              flexShrink: 0,
            }}
          >
            {RIGHTS_CARD_CONTENT.footer}
          </p>
        ) : (
          <div
            className="rights-card-footer"
            style={{
              marginTop: "0.18em",
              paddingTop: "0.18em",
              borderTop: "2px solid #CBD5E1",
              textAlign: "center",
              flexShrink: 0,
              color: INK,
            }}
          >
            <p
              style={{
                margin: 0,
                fontWeight: 700,
                fontSize: "2.45cqw",
                letterSpacing: "0.02em",
              }}
            >
              {RIGHTS_CARD_CONTENT.site}
            </p>
            <p
              style={{
                margin: "0.08em 0 0",
                fontSize: "1.95cqw",
                lineHeight: 1.2,
              }}
            >
              {RIGHTS_CARD_CONTENT.footer}
            </p>
            <p
              style={{
                margin: "0.06em 0 0",
                fontSize: "1.75cqw",
                fontStyle: "italic",
              }}
            >
              {RIGHTS_CARD_CONTENT.disclaimer}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
