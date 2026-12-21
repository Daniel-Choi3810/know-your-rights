export const RIGHTS_CARD_SITE = "knowyourrights.guide";

export const RIGHTS_CARD_EMPHASIS_WORDS = ["SILENT", "NOT", "ATTORNEY"] as const;

export const RIGHTS_CARD_CONTENT = {
  title: "I AM EXERCISING MY CONSTITUTIONAL RIGHTS.",
  bullets: [
    "I am choosing to remain SILENT.",
    "I do NOT consent to any search of my person, my belongings, or my home.",
    "If I am not free to leave, I wish to invoke my right to an ATTORNEY before answering any questions.",
    "I do not consent to any recording or photographing of my documents.",
    "I will not sign anything without first consulting an attorney.",
    "I wish to make a phone call.",
  ],
  site: RIGHTS_CARD_SITE,
  footer:
    "These constitutional protections apply to ALL people in the United States, regardless of immigration status.",
  disclaimer: "Educational resource. Not legal advice.",
} as const;

export type RightsCardTextRun = {
  readonly text: string;
  readonly strong: boolean;
};

const EMPHASIS_PATTERN = /\b(SILENT|NOT|ATTORNEY)\b/g;

/** Split an English rights-card bullet so SILENT, NOT, and ATTORNEY can render bold. */
export function splitRightsCardBullet(
  bullet: string,
): readonly RightsCardTextRun[] {
  const runs: RightsCardTextRun[] = [];
  let lastIndex = 0;

  for (const match of bullet.matchAll(EMPHASIS_PATTERN)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      runs.push({ text: bullet.slice(lastIndex, index), strong: false });
    }
    runs.push({ text: match[0], strong: true });
    lastIndex = index + match[0].length;
  }

  if (lastIndex < bullet.length) {
    runs.push({ text: bullet.slice(lastIndex), strong: false });
  }

  return runs;
}
