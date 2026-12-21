import { track } from "@vercel/analytics";

import type { SupportedLang } from "@/lib/content";
import type { CanonicalSituationId } from "@/lib/scripts";

export const ANALYTICS_EVENT_NAMES = [
  "language_switched",
  "rights_card_opened",
  "script_audio_played",
  "situation_shared",
  "qr_pdf_downloaded",
  "rights_card_exported",
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENT_NAMES)[number];

export type ShareMethod = "native" | "clipboard";
export type RightsCardExportMethod = "png" | "print";

type LangProperty = {
  readonly lang: SupportedLang;
};

type SituationProperty = {
  readonly id: CanonicalSituationId;
};

export type AnalyticsEventProperties = {
  readonly language_switched: LangProperty;
  readonly rights_card_opened: LangProperty;
  readonly script_audio_played: LangProperty & SituationProperty;
  readonly situation_shared: LangProperty &
    SituationProperty & { readonly method: ShareMethod };
  readonly qr_pdf_downloaded: LangProperty;
  readonly rights_card_exported: LangProperty & {
    readonly method: RightsCardExportMethod;
  };
};

function toTrackProperties(
  properties: AnalyticsEventProperties[AnalyticsEventName],
): Record<string, string> {
  const payload: Record<string, string> = {};

  if ("lang" in properties) {
    payload.lang = properties.lang;
  }
  if ("id" in properties) {
    payload.id = properties.id;
  }
  if ("method" in properties) {
    payload.method = properties.method;
  }

  return payload;
}

/**
 * Send a privacy-safe custom analytics event.
 * Runtime or offline failures are swallowed so tracking never disrupts the app.
 */
export function trackEvent<Name extends AnalyticsEventName>(
  name: Name,
  properties: AnalyticsEventProperties[Name],
): void {
  try {
    track(name, toTrackProperties(properties));
  } catch {
    // Analytics must never throw into UI flows.
  }
}
