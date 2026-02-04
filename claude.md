# Know Your Rights - PWA

An offline-first Preact PWA providing rights information and step-by-step situation guidance, optimized for low-end devices and high-stress situations.

## Project Overview

### Core Mission

Provide immediate, actionable guidance for people encountering law enforcement or immigration situations. The app prioritizes "what do I do right now?" over comprehensive legal education.

### Design Principles

- **"Do" before "Read"**: Action checklists first, explanations second
- **One-hand use**: Large tap targets (min 44px), simple navigation, short screens
- **Offline-first**: All situation content packaged and cached for airplane mode
- **Safety-by-design**: No sensitive data storage, no logging, clear disclaimers
- **Calm UI**: Reduced visual weight, softened borders, minimal cognitive load

## Tech Stack

| Category   | Technology                       |
| ---------- | -------------------------------- |
| Framework  | Preact with preact-iso (routing) |
| Build      | Vite                             |
| Language   | TypeScript                       |
| Styling    | Tailwind CSS v4                  |
| Components | shadcn/ui + Storybook            |
| Unit Tests | Vitest                           |
| E2E Tests  | Playwright                       |
| PWA        | Workbox via vite-plugin-pwa      |

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── BottomNav/       # Bottom navigation bar (deprecated)
│   ├── LanguageSwitcher.tsx # EN/ES toggle button
│   ├── TopNav/          # Top segmented navigation + app header
│   ├── Header/          # Shared header component
│   ├── Layout/          # Layout components (PageLayout)
│   └── ui/              # shadcn/ui components
├── context/             # React contexts
│   ├── AccessibilityContext.tsx
│   └── LanguageContext.tsx   # Language state (lang + setLanguage)
├── lib/                 # Utilities and helpers
│   ├── content.ts       # Async content loaders (situations, rights JSON)
│   ├── i18n/            # Internationalization
│   │   ├── index.ts     # Public API: useT, t, TranslationKey
│   │   └── translations.ts # EN + ES UI string dictionaries (~120 keys)
│   ├── routes.ts        # Centralized route definitions
│   ├── textSize.ts      # Text size utilities (heading/title/body/caption)
│   ├── hooks/
│   │   ├── useNavigate.ts   # Navigation hook wrapper
│   │   └── useContent.ts    # Content loading hooks (useSituations, useRights)
│   └── utils.ts         # General utilities (cn, etc.)
├── pages/               # Route-level components
│   ├── home/            # Home page with situation picker
│   │   ├── components/  # Header, QuickRightsCard, SituationButton, SituationGrid
│   │   ├── constants.ts # Situation data
│   │   └── index.tsx
│   ├── situations-search/ # Searchable situation list
│   │   ├── components/  # SearchBar, SituationCard, SituationGroup, EmptyState
│   │   ├── hooks/       # useSituationSearch
│   │   ├── constants.ts # Pre-computed SITUATIONS_BY_CONTEXT, icons
│   │   └── index.tsx
│   ├── situation-detail/ # Individual situation view
│   │   ├── components/  # Checklist, InlineScriptReveal, ConditionalAccordion, ActionButtons
│   │   ├── buildInlineFlow.ts # Normalises ChecklistStep[] → InlineFlowStep[]
│   │   ├── types.ts     # StepItem, ChecklistStep, ConditionalItem, SituationData, InlineFlowStep
│   │   ├── constants.ts # Inline fallback situation data
│   │   └── index.tsx
│   ├── quick-rights/    # Condensed rights reference
│   │   ├── components/  # RightsList, WarrantGrid, RememberCard
│   │   ├── constants.ts # CORE_RIGHTS, SEARCHES_AND_WARRANTS, REMINDERS
│   │   └── index.tsx
│   ├── resources/       # External help and organizations
│   │   ├── components/  # ResourceCard, ResourceSection, OfflineNotice
│   │   ├── constants.ts # RESOURCE_SECTIONS data
│   │   └── index.tsx
│   ├── about/           # App info, privacy, sources, feedback
│   │   ├── components/  # InfoSection, SourcesSection, FeedbackSection, EmergencyNotice
│   │   ├── constants.ts # INFO_SECTIONS, SOURCES, CONTACT_EMAIL
│   │   └── index.tsx
│   └── settings/
├── types/               # TypeScript type definitions
├── index.tsx            # App entry point
└── style.css            # Global styles + CSS variables

public/
├── content/
│   ├── en/
│   │   ├── situations.json  # All situation data (precached)
│   │   └── rights.json      # Core rights, warrants, reminders (precached)
│   └── es/
│       ├── situations.json  # Spanish situation data (precached)
│       └── rights.json      # Spanish rights data (precached)
├── icons/
│   ├── icon-192.png         # PWA icon 192x192
│   ├── icon-512.png         # PWA icon 512x512
│   └── icon-maskable-512.png # Maskable icon for Android
├── favicon.svg
└── manifest.webmanifest     # PWA manifest
```

## Architecture Patterns

### Page Layout Pattern

All pages wrap content in `<PageLayout>` which provides:

- Fixed bottom navigation
- Proper padding to prevent nav overlap
- End-of-content gradient fade for visual separation
- Safe area support for iOS devices

```tsx
export function SomePage() {
  return (
    <PageLayout>
      <header>...</header>
      <main>...</main>
    </PageLayout>
  );
}
```

### Accessibility Context

Global accessibility settings managed via React Context.
Large text is enabled by default for better readability in high-stress situations.

```tsx
const { largeTextMode } = useAccessibility(); // Always returns true
```

### Centralized Routes

All routes defined in `src/lib/routes.ts`:

```tsx
import { ROUTES } from "@/lib/routes";
go(ROUTES.quickRights);
go(ROUTES.situationDetail(id));
```

### Barrel Exports

Page-specific components use barrel exports:

```tsx
// Import multiple components from one path
import { Header, QuickRightsCard, SituationGrid } from "./components";
```

### Class Name Utility

Use `cn()` for conditional class names:

```tsx
import { cn } from "@/lib/utils";
className={cn("base-class", conditional && "conditional-class")}
```

### Content Loading (JSON + Inline Fallback)

Pages load content from precached JSON files via hooks, with inline constants as immediate fallback (no loading spinners):

```tsx
import { useSituations, useRights } from "@/lib/hooks/useContent";

// Returns inline data immediately, updates from JSON in background
const situations = useSituations();
const { coreRights, searchesAndWarrants, reminders } = useRights();
```

Content JSON lives in `public/content/{lang}/` and is precached by the service worker. The fetch path is language-aware via `localStorage.getItem("kyr-lang")`.

Notes on the recent refactor:

- Resource and About content are stored as language-neutral JSON (structural data only) in `/public/content/{lang}/` and are combined at runtime with translation metadata kept in constants (e.g. `RESOURCE_SECTION_METADATA`) using enrichment hooks like `useEnrichedResources()` and `useAbout()`.
- This keeps JSON files identical across languages, centralizes UI strings in `src/lib/i18n/translations.ts`, and preserves the inline constant fallback so pages render even without network access.

Testing offline behavior:

- `npm run dev` (Vite dev server): service worker and production caching are unreliable — offline testing may fail here and that's expected.
- `npm run build && npm run preview`: use the production preview to validate SW precaching and offline behavior. Load the site online first so the SW can install and cache assets, then set DevTools → Network → Offline and reload to confirm offline functionality.

### Text Size Variants

Use `getTextSizeClass()` for consistent text sizing (large text by default):

```tsx
import { getTextSizeClass } from "@/lib/textSize";

// Available variants: heading, title, body, caption
const headingClass = getTextSizeClass("heading");
const captionClass = getTextSizeClass("caption");
```

## Content Schema

### Situation Data Types

Defined in `src/pages/situation-detail/types.ts`:

```typescript
/** A single bullet-point inside a conditional or checklist step. */
interface StepItem {
  text: string;
  script?: string; // 0 or 1 "exact words" phrase — key into SCRIPT_REGISTRY
}

/** A checklist step that may carry an inline script and/or conditional branches. */
interface ChecklistStep extends StepItem {
  conditionals?: ConditionalItem[]; // 0 to many conditional branches
}

interface ConditionalItem {
  heading: string;
  steps: StepItem[]; // each bullet can have its own optional script
  children?: ConditionalItem[]; // max nesting depth = 2
}

interface SituationData {
  title: string;
  checklist: ChecklistStep[];
  context: SituationContext; // "home" | "public" | "vehicle" | "work" | "custody" | "witness"
}
```

### Situation JSON Structure

Each situation in `public/content/{lang}/situations.json` and `src/pages/situation-detail/constants.ts` follows this shape:

```jsonc
{
  "door": {
    "title": "Someone is at my door",
    "context": "home",
    "checklist": [
      { "text": "Plain step with no extras" },
      {
        "text": "Step with exact words to say",
        "script": "I do not consent to a search.",
      },
      {
        "text": "Step with script and conditionals",
        "script": "I want to see your warrant.",
        "conditionals": [
          {
            "heading": "If they say they have a warrant",
            "steps": [
              { "text": "Plain bullet" },
              {
                "text": "Bullet with script",
                "script": "I want to speak to a lawyer.",
              },
            ],
          },
        ],
      },
    ],
  },
}
```

### Script Registry

All `script` values must be keys in `SCRIPT_REGISTRY` (`src/lib/scripts.ts`). The registry maps English phrases to Spanish meanings for i18n display:

```typescript
export const SCRIPT_REGISTRY = {
  "I do not consent to a search.": {
    esMeaning: "No doy mi consentimiento para que registren.",
  },
  // ... more phrases
} as const;
```

To add a new script phrase: register it in `SCRIPT_REGISTRY` with its `esMeaning`, then reference it by exact string in the checklist step's `script` field.

### Editing Situation Content

To update situation content, edit these three files in sync:

1. `src/pages/situation-detail/constants.ts` — inline TypeScript fallback
2. `public/content/en/situations.json` — English JSON (precached by SW)
3. `public/content/es/situations.json` — Spanish JSON (precached by SW, `script` values stay in English as SCRIPT_REGISTRY keys)

### Data Flow

```
JSON / constants.ts (ChecklistStep[])
    → buildInlineFlow() (normalizes → InlineFlowStep[])
        → Checklist (renders numbered steps)
            → InlineScriptReveal (collapsible "Show exact words" per step)
            → ConditionalAccordion (expandable branches, each with its own script toggle)
```

## Key Components

| Component              | Purpose                                                     | Status  |
| ---------------------- | ----------------------------------------------------------- | ------- |
| `PageLayout`           | Consistent page structure with nav                          | ✅ Done |
| `BottomNavBar`         | Fixed bottom navigation                                     | ✅ Done |
| `Header`               | Shared sticky header with title                             | ✅ Done |
| `SituationButton`      | Situation card in home grid                                 | ✅ Done |
| `SituationGrid`        | Grid of situation buttons                                   | ✅ Done |
| `QuickRightsCard`      | Primary CTA card                                            | ✅ Done |
| `SituationCard`        | Card for situation list (searchable)                        | ✅ Done |
| `SituationGroup`       | Groups situations by context with icon                      | ✅ Done |
| `SearchBar`            | Sticky search with clear button                             | ✅ Done |
| `EmptyState`           | No results with suggestions                                 | ✅ Done |
| `Checklist`            | Inline flow: numbered steps + scripts + conditionals        | ✅ Done |
| `InlineScriptReveal`   | Collapsible "Show exact words" per step                     | ✅ Done |
| `ConditionalAccordion` | Expandable conditional branches with per-step script toggle | ✅ Done |
| `ActionButtons`        | Emergency hotline + share buttons                           | ✅ Done |
| `RightsList`           | Core rights list with dividers                              | ✅ Done |
| `WarrantGrid`          | 2-column search/warrant cards                               | ✅ Done |
| `RememberCard`         | Highlighted reminder callout                                | ✅ Done |
| `ResourceCard`         | Resource with call/website actions                          | ✅ Done |
| `ResourceSection`      | Grouped resources with header                               | ✅ Done |
| `OfflineNotice`        | Offline warning banner                                      | ✅ Done |
| `InfoSection`          | Reusable card with icon list (about page)                   | ✅ Done |
| `SourcesSection`       | Last reviewed + sources list                                | ✅ Done |
| `FeedbackSection`      | Contact card with email action                              | ✅ Done |
| `EmergencyNotice`      | Emergency services callout                                  | ✅ Done |
| `LanguageSwitcher`     | Toggle English/Spanish                                      | ✅ Done |
| `UpdateBanner`         | "New content available" notification                        | 🔲 Todo |
| `SafetyNoticeModal`    | First-launch disclaimer                                     | 🔲 Todo |

## Pages Specification

### Home (`/`)

- "What's happening?" situation picker with large buttons:
  - Someone is at the door
  - Someone stopped me in public
  - At work
  - In a vehicle
  - Detention/custody
  - Helping someone else
- Quick Rights shortcut button
- Offline status indicator

### Situations Search (`/situations`)

- Sticky search bar with real-time filtering
- Situations grouped by context (At the Door, In Public, etc.) with icons
- Cards show title and first checklist item as preview
- Empty state with search suggestions
- Pre-computed data for O(1) lookups

### Situation Detail (`/situations/:id`)

- **Header**: Back button, title
- **Inline Flow Checklist**: Single unified list combining steps, scripts, and conditionals:
  - Numbered steps with checkable items and visual feedback on completion
  - Steps with inline content (script and/or conditionals) get a card border; plain steps have no border
  - Each step can have 0-1 "exact words" script, revealed via collapsible "Show exact words" toggle
  - Each step can have 0-many conditional branches rendered as inline accordions (single-open sibling behavior)
  - Conditional branch bullets can also have per-step scripts, toggled via their own "Show exact words" button
  - Scripts are tap-to-copy with clipboard feedback and Spanish meaning display
- **Remember Card**: Key reminders at bottom
- **Action Buttons**: Resources + quick rights + back buttons at bottom

### Quick Rights (`/quick-rights`)

Condensed "in the moment" guide with three sections:

- **Core Rights**: 6 fundamental rights (silence, refuse searches, attorney, etc.)
- **Searches & Warrants**: 2-column grid explaining warrant requirements
- **Remember This**: Highlighted callout with key reminders

### Resources (`/resources`)

Organized external help with four sections:

- **Get Help Now**: Emergency legal aid and hotlines
- **Legal & Advocacy Organizations**: National resources
- **Preparation & Know-Before**: Educational materials
- **Community & Support**: Mutual aid and wellness

Features:

- Offline notice banner at top
- Blue accent on Website links (indicates external navigation)
- Call buttons remain neutral gray
- Footer disclaimer

### About (`/about`)

App information and legal disclaimers with visual hierarchy:

- **What this app is**: Step-by-step guidance, copyable scripts, offline-first (prominent header)
- **What this app is not**: Not legal advice disclaimers (muted card variant)
- **Privacy**: No tracking, no accounts, local storage only
- **Sources & updates**: Last reviewed date, source organizations
- **Feedback**: Email contact with distinct tinted card (`bg-primary/5`)
- **Emergency notice**: 911 callout with destructive accent

Features:

- Header uses `statusVariant="muted"` for de-emphasized offline badge
- First section header prominent, subsequent headers muted
- Feedback card visually distinct for actionable content

### Settings (`/settings`)

- Language (English/Spanish)
- Audio toggle / low-data mode
- Clear app data (cache reset)

## Offline Strategy

### Precache (essential, always available)

- Core app shell (HTML, CSS, JS) — Vite build output
- `public/content/en/situations.json` and `rights.json`
- PWA icons and favicon
- Managed by Workbox via `vite-plugin-pwa` with `globPatterns: ["**/*.{js,css,html,svg,png,ico,json,woff,woff2}"]`

### Runtime Cache

- Same-origin static assets (style, script, image): CacheFirst with 30-day expiration
- External links (resources page): not cached, may fail offline

### SPA Navigation Fallback

- Workbox `navigateFallback: "/index.html"` ensures all SPA routes work offline
- Denylist: `/^\/api/` and `/\.[^/]+$/` (file extensions)

### Service Worker Update

- `registerType: "autoUpdate"` — SW updates automatically on reload
- No user prompt required; new content available on next visit

## Accessibility Requirements

- WCAG 2.1 AA compliance
- Minimum tap target: 44x44px
- Color contrast: 4.5:1 minimum
- Screen reader labels on all interactive elements (`aria-label`, `aria-pressed`, `aria-current`)
- Large text by default: 1.5x base font size for better readability
- Reduced motion support (`motion-reduce:*` variants)
- Consistent focus rings (`focus-visible:ring-2 ring-primary ring-offset-2`)
- No dense paragraphs (max 3-4 sentences)

## Privacy & Safety

**CRITICAL**: This app must never compromise user safety.

- **No personal data collection**: Don't store names, case details, location
- **No analytics by default**: If added later, must be opt-in and privacy-respecting
- **No situation path logging**: Never record which situations users view
- **Clear disclaimers**: "This is not legal advice" on every situation
- **No external requests in offline mode**: All content local
- **localStorage only for preferences**: Only language preference (`kyr-lang`) stored

## Development Commands

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run storybook    # Component development
npm run build-storybook  # Build Storybook
npm run test         # Run Vitest tests
```

## Milestones

### MVP

- [x] Core navigation and routing
- [x] Home page with situation picker
- [x] Bottom navigation bar
- [x] Large text by default
- [x] PageLayout pattern
- [x] Situations search with search
- [x] Situation detail page with checklist, scripts, conditionals
- [x] Quick Rights page with core rights, warrants, reminders
- [x] Resources page with external help links
- [x] About page with disclaimers, sources, privacy, feedback
- [ ] 5-7 situations with full content
- [x] PWA offline caching (Workbox via vite-plugin-pwa)
- [x] Content packaged as precached JSON (public/content/en/)
- [x] English + Spanish for core screens
- [ ] Basic Storybook component library

### v1.1 (Usability & Trust)

- [ ] Audio playback for scripts
- [ ] Content update banner + versioning
- [ ] Improved resource organization

### v1.2 (Scaling Content)

- [ ] Expand to more situations
- [ ] "Helper mode" (helping someone else)
- [ ] Print/share rights card as image

## Code Conventions

### Component Structure

- Use functional components with hooks
- Keep components small and focused (<100 lines ideally)
- Colocate page-specific components in `pages/[page]/components/`
- Use barrel exports (`index.ts`) for component directories

### Styling

- Use Tailwind CSS utility classes
- Use `cn()` utility for conditional classes
- Softened borders (`border-border/50`) for reduced visual weight
- Targeted transitions (`transition-colors`) not `transition-all`
- Always include `motion-reduce:transition-none`

### Accessibility

- All buttons must have `type="button"`
- All icons must have `aria-hidden="true"`
- Interactive elements need `aria-label` or visible text
- Toggle buttons need `aria-pressed`
- Use consistent focus ring pattern

### TypeScript

- Use TypeScript strict mode
- Define interfaces for all props
- Use `readonly` for constant arrays
- Prefer `type` imports where possible

### State Management

- Use React Context for global state (accessibility, theme)
- Persist user preferences to localStorage
- Keep state minimal and colocated
