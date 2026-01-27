# Know Your Rights - PWA

An offline-first Preact PWA providing rights information and step-by-step scenario guidance, optimized for low-end devices and high-stress situations.

## Project Overview

### Core Mission
Provide immediate, actionable guidance for people encountering law enforcement or immigration situations. The app prioritizes "what do I do right now?" over comprehensive legal education.

### Design Principles
- **"Do" before "Read"**: Action checklists first, explanations second
- **One-hand use**: Large tap targets (min 44px), simple navigation, short screens
- **Offline-first**: All scenario content packaged and cached for airplane mode
- **Safety-by-design**: No sensitive data storage, no logging, clear disclaimers
- **Calm UI**: Reduced visual weight, softened borders, minimal cognitive load

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Preact with preact-iso (routing) |
| Build | Vite |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui + Storybook |
| Unit Tests | Vitest |
| E2E Tests | Playwright |
| PWA | Workbox via vite-plugin-pwa (to be added) |

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── BottomNav/       # Bottom navigation bar
│   ├── Header/          # Shared header component
│   ├── Layout/          # Layout components (PageLayout)
│   └── ui/              # shadcn/ui components
├── context/             # React contexts
│   └── AccessibilityContext.tsx
├── lib/                 # Utilities and helpers
│   ├── routes.ts        # Centralized route definitions
│   ├── textSize.ts      # Text size utilities (heading/title/body/caption)
│   ├── useNavigate.ts   # Navigation hook wrapper
│   └── utils.ts         # General utilities (cn, etc.)
├── pages/               # Route-level components
│   ├── home/            # Home page with scenario picker
│   │   ├── components/  # Header, QuickRightsCard, ScenarioButton, ScenarioGrid
│   │   ├── constants.ts # Scenario data
│   │   └── index.tsx
│   ├── scenarios-index/ # Searchable scenario list
│   │   ├── components/  # SearchBar, ScenarioCard, ScenarioGroup, EmptyState
│   │   ├── hooks/       # useScenarioSearch
│   │   ├── constants.ts # Pre-computed SCENARIOS_BY_CONTEXT, icons
│   │   └── index.tsx
│   ├── scenario-detail/ # Individual scenario view
│   │   ├── components/  # Checklist, ScriptCards, RightsSection, etc.
│   │   ├── hooks/       # useCopyToClipboard
│   │   ├── types.ts     # ScenarioData, ScenarioContext types
│   │   └── index.tsx
│   ├── quick-rights/
│   ├── resources/
│   └── settings/
├── types/               # TypeScript type definitions
├── index.tsx            # App entry point
└── style.css            # Global styles + CSS variables

content/
├── en/
│   └── scenarios/       # English scenario JSON files
├── es/
│   └── scenarios/       # Spanish scenario JSON files
└── resources.json       # Hotlines, legal aid, community resources

public/
├── icons/               # PWA icons
└── manifest.json        # PWA manifest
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
Global accessibility settings managed via React Context:
- `largeTextMode` - persisted to localStorage
- `toggleLargeTextMode()` - toggle function

```tsx
const { largeTextMode, toggleLargeTextMode } = useAccessibility();
```

### Centralized Routes
All routes defined in `src/lib/routes.ts`:
```tsx
import { ROUTES } from "@/lib/routes";
go(ROUTES.quickRights);
go(ROUTES.scenarioDetail(id));
```

### Barrel Exports
Page-specific components use barrel exports:
```tsx
// Import multiple components from one path
import { Header, QuickRightsCard, ScenarioGrid } from "./components";
```

### Class Name Utility
Use `cn()` for conditional class names:
```tsx
import { cn } from "@/lib/utils";
className={cn("base-class", conditional && "conditional-class")}
```

### Pre-computed Data
For performance, pre-compute lookups at module load rather than per-render:
```tsx
// constants.ts - computed once at import
export const SCENARIOS_BY_CONTEXT = (() => {
  const grouped: Record<string, ScenarioData[]> = {};
  // ... grouping logic
  return grouped;
})();

// Usage - O(1) lookup
const scenarios = SCENARIOS_BY_CONTEXT[context];
```

### Text Size Variants
Use `getTextSizeClass()` for accessibility-aware text sizing:
```tsx
import { getTextSizeClass } from "@/lib/textSize";
const { largeTextMode } = useAccessibility();

// Available variants: heading, title, body, caption
const headingClass = getTextSizeClass("heading", largeTextMode);
const captionClass = getTextSizeClass("caption", largeTextMode);
```

## Content Schema

### Scenario JSON Structure
```typescript
interface Scenario {
  id: string;
  title: string;
  summary: string;
  tags: string[];  // e.g., "door", "workplace", "traffic-stop", "detention"
  urgencyLevel: "low" | "medium" | "high";
  steps: {
    short: string;      // "Stay calm. Don't open the door."
    details?: string;   // Expandable explanation
    script?: string;    // Exact words to say
  }[];
  scripts: {
    phrase: string;
    context?: string;
  }[];
  donts: string[];
  branches?: {
    condition: string;
    steps: Scenario["steps"];
  }[];
  resources: {
    type: "hotline" | "organization" | "preparation";
    name: string;
    value: string;
  }[];
  lastReviewed: string;  // ISO date
  jurisdictionNote?: string;
}
```

## Key Components

| Component | Purpose | Status |
|-----------|---------|--------|
| `PageLayout` | Consistent page structure with nav | ✅ Done |
| `BottomNavBar` | Fixed bottom navigation | ✅ Done |
| `Header` | Shared sticky header with title | ✅ Done |
| `ScenarioButton` | Scenario card in home grid | ✅ Done |
| `ScenarioGrid` | Grid of scenario buttons | ✅ Done |
| `QuickRightsCard` | Primary CTA card | ✅ Done |
| `ScenarioCard` | Card for scenario list (searchable) | ✅ Done |
| `ScenarioGroup` | Groups scenarios by context with icon | ✅ Done |
| `SearchBar` | Sticky search with clear button | ✅ Done |
| `EmptyState` | No results with suggestions | ✅ Done |
| `Checklist` | Numbered step checklist with checkboxes | ✅ Done |
| `ScriptCards` | Tappable copy cards for phrases | ✅ Done |
| `RightsSection` | Collapsible rights reference | ✅ Done |
| `ConditionalAccordion` | Expandable conditional branches | ✅ Done |
| `ActionButtons` | Emergency hotline + share buttons | ✅ Done |
| `LanguageSwitcher` | Toggle English/Spanish | 🔲 Todo |
| `ResourceListItem` | Hotline/link/address display | 🔲 Todo |
| `UpdateBanner` | "New content available" notification | 🔲 Todo |
| `SafetyNoticeModal` | First-launch disclaimer | 🔲 Todo |

## Pages Specification

### Home (`/`)
- "What's happening?" scenario picker with large buttons:
  - Someone is at the door
  - Stopped in public
  - At work
  - In a vehicle
  - Detention/custody
  - Helping someone else
- Quick Rights shortcut button
- Offline status indicator
- Large text mode toggle (persisted)

### Scenarios Index (`/scenarios`)
- Sticky search bar with real-time filtering
- Scenarios grouped by context (At the Door, In Public, etc.) with icons
- Cards show title and first checklist item as preview
- Empty state with search suggestions
- Pre-computed data for O(1) lookups

### Scenario Detail (`/scenarios/:id`)
- **Header**: Back button, title, share action
- **Checklist**: Numbered steps with checkable items, visual feedback on completion
- **Scripts**: Full-card tappable copy with "Tap to copy" hint, success animation
- **Rights Reference**: Collapsible section with don'ts list
- **Conditionals**: Accordion for branching scenarios
- **Action Buttons**: Emergency hotline + share buttons at bottom

### Quick Rights (`/quick-rights`)
Condensed "in the moment" guide:
- You can remain silent
- You can refuse consent to search
- Ask if you are free to leave
- Do not sign documents you don't understand
- Ask for an attorney

Features: Large copy buttons, "Show on screen" large text mode

### Resources (`/resources`)
- Find legal help
- Hotlines
- Preparation checklist
- Community resources
- FAQ

Mark external links clearly (may not work offline)

### Settings (`/settings`)
- Language (English/Spanish)
- Text size / Large text mode
- Audio toggle / low-data mode
- Clear app data (cache reset)
- About / disclaimers / sources

## Offline Strategy

### Precache (essential, always available)
- Core app shell (HTML, CSS, JS)
- All scenario JSON files
- Icons and fonts
- Quick Rights content

### Runtime Cache
- Content updates: Stale-While-Revalidate
- Audio files: Cache First with size limits

### Content Versioning
- `manifest.json` includes `contentVersion`
- On online: check for updates, prompt user
- User controls when to update

## Accessibility Requirements

- WCAG 2.1 AA compliance
- Minimum tap target: 44x44px
- Color contrast: 4.5:1 minimum
- Screen reader labels on all interactive elements (`aria-label`, `aria-pressed`, `aria-current`)
- Large text mode: 1.5x base font size (persisted to localStorage)
- Reduced motion support (`motion-reduce:*` variants)
- Consistent focus rings (`focus-visible:ring-2 ring-primary ring-offset-2`)
- No dense paragraphs (max 3-4 sentences)

## Privacy & Safety

**CRITICAL**: This app must never compromise user safety.

- **No personal data collection**: Don't store names, case details, location
- **No analytics by default**: If added later, must be opt-in and privacy-respecting
- **No scenario path logging**: Never record which scenarios users view
- **Clear disclaimers**: "This is not legal advice" on every scenario
- **No external requests in offline mode**: All content local
- **localStorage only for preferences**: Only accessibility settings stored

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
- [x] Home page with scenario picker
- [x] Bottom navigation bar
- [x] Large text mode (persisted)
- [x] PageLayout pattern
- [x] Scenarios index with search
- [x] Scenario detail page with checklist, scripts, conditionals
- [ ] 5-7 scenarios with full content
- [ ] Quick Rights page content
- [ ] PWA offline caching (Workbox)
- [ ] English + Spanish for core screens
- [ ] Disclaimers and sources
- [ ] Basic Storybook component library

### v1.1 (Usability & Trust)
- [ ] Audio playback for scripts
- [ ] Content update banner + versioning
- [ ] Improved resource organization

### v1.2 (Scaling Content)
- [ ] Expand to more scenarios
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
