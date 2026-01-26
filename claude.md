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

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Preact with preact-iso (routing) |
| Build | Vite |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Components | Storybook |
| Unit Tests | Vitest |
| E2E Tests | Playwright |
| PWA | Workbox via vite-plugin-pwa (to be added) |

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/           # Route-level components
│   ├── Home/
│   ├── ScenariosIndex/
│   ├── ScenarioDetail/
│   ├── QuickRights/
│   ├── Resources/
│   └── Settings/
├── hooks/           # Custom Preact hooks
├── stores/          # State management (nanostores)
├── utils/           # Helper functions
├── types/           # TypeScript type definitions
├── index.tsx        # App entry point
└── style.css        # Global styles

content/
├── en/
│   └── scenarios/   # English scenario JSON files
├── es/
│   └── scenarios/   # Spanish scenario JSON files
└── resources.json   # Hotlines, legal aid, community resources

public/
├── icons/           # PWA icons
└── manifest.json    # PWA manifest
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

## Key Components to Build

| Component | Purpose |
|-----------|---------|
| `ScenarioCard` | Preview card for scenario list |
| `ScenarioStepsChecklist` | Interactive step-by-step guide |
| `ExpandableCallout` | Collapsible Do/Don't/Script sections |
| `CopyPhraseButton` | Copy text with visual feedback |
| `OfflineBadge` | Offline status indicator |
| `LanguageSwitcher` | Toggle English/Spanish |
| `LargeTextToggle` | Accessibility text size control |
| `ResourceListItem` | Hotline/link/address display |
| `UpdateBanner` | "New content available" notification |
| `SafetyNoticeModal` | First-launch disclaimer |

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
- Update banner (when online with new content)

### Scenarios Index (`/scenarios`)
- Search and filter by situation, risk level, language
- Cards showing: title, immediate steps preview, estimated read time

### Scenario Detail (`/scenarios/:id`)
- **Immediate steps**: 3-7 step checklist with expand for details
- **What to say**: Copyable scripts with optional audio
- **What not to do**: Clear don'ts list
- **Conditional branches**: "If you have documents / if you don't"
- **Resources**: Relevant hotlines and legal aid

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
- Screen reader labels on all interactive elements
- "Read aloud" mode for scripts (Web Speech API)
- Large text mode: 1.5x base font size
- No dense paragraphs (max 3-4 sentences)

## Privacy & Safety

**CRITICAL**: This app must never compromise user safety.

- **No personal data collection**: Don't store names, case details, location
- **No analytics by default**: If added later, must be opt-in and privacy-respecting
- **No scenario path logging**: Never record which scenarios users view
- **Clear disclaimers**: "This is not legal advice" on every scenario
- **No external requests in offline mode**: All content local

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
- [ ] Core navigation and routing
- [ ] 5-7 scenarios with full content
- [ ] Quick Rights page
- [ ] PWA offline caching (Workbox)
- [ ] English + Spanish for core screens
- [ ] Disclaimers and sources
- [ ] Basic Storybook component library

### v1.1 (Usability & Trust)
- [ ] Large text mode
- [ ] Audio playback for scripts
- [ ] Content update banner + versioning
- [ ] Improved resource organization

### v1.2 (Scaling Content)
- [ ] Expand to more scenarios
- [ ] "Helper mode" (helping someone else)
- [ ] Print/share rights card as image

## Code Conventions

- Use functional components with hooks
- Keep components small and focused
- Colocate component styles when needed
- Use TypeScript strict mode
- Write Storybook stories for all components
- Include axe-core accessibility checks in stories
- Minimize bundle size (lazy load non-essential content)
