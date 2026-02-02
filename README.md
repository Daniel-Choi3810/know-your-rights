# Know Your Rights

An offline-first Progressive Web App providing immediate, actionable guidance for people encountering law enforcement or immigration situations.

## Why This App?

In high-stress encounters, people need clear answers to "what do I do right now?" — not legal textbooks. This app delivers:

- **Step-by-step checklists** for common situations (someone at the door, traffic stops, workplace, detention)
- **Copyable scripts** — exact phrases to say
- **Works offline** — all content cached for when you need it most
- **No data collection** — your safety is the priority

## Features

- **Situation Guides**: Inline flow checklists with numbered steps, collapsible "exact words" scripts, and conditional branches
- **Searchable Index**: Find situations quickly with real-time search
- **Copyable Scripts**: Tap-to-copy phrases with clipboard feedback and Spanish meaning display
- **Quick Rights**: Condensed guide with core rights, warrants info, and reminders
- **Resources**: External legal help, hotlines, and community support
- **About**: App info, privacy policy, sources, and feedback contact
- **Multilingual**: English and Spanish support
- **Offline-First**: Full functionality without internet connection
- **Accessibility**: Large text by default, screen reader support, reduced motion support
- **Privacy-Focused**: No tracking, no logging, no personal data stored
- **Calm UI**: Designed for high-stress situations with minimal visual noise

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/know-your-rights.git
cd know-your-rights

# Install dependencies
npm install

# Start development server
npm run dev
```

### Development Commands

| Command                   | Description                                       |
| ------------------------- | ------------------------------------------------- |
| `npm run dev`             | Start dev server at http://localhost:5173         |
| `npm run build`           | Build for production to `dist/`                   |
| `npm run preview`         | Preview production build at http://localhost:4173 |
| `npm run storybook`       | Launch Storybook at http://localhost:6006         |
| `npm run build-storybook` | Build static Storybook                            |
| `npm run test`            | Run unit tests                                    |

## Tech Stack

- **Framework**: [Preact](https://preactjs.com/) with preact-iso routing
- **Build**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4 + [shadcn/ui](https://ui.shadcn.com/)
- **Components**: [Storybook](https://storybook.js.org/)
- **Testing**: Vitest + Playwright
- **PWA**: Workbox (via vite-plugin-pwa)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── BottomNav/       # Bottom navigation
│   ├── Header/          # Shared header component
│   ├── Layout/          # Page layout wrapper
│   └── ui/              # shadcn/ui components
├── context/             # React contexts (accessibility)
├── lib/                 # Utilities (routes, text sizing, etc.)
├── pages/               # Route-level components
│   ├── home/            # Situation picker with grid
│   │   ├── components/  # SituationGrid, QuickRightsCard, etc.
│   │   └── constants.ts # Situation data
│   ├── situations-search/ # Searchable situation list
│   │   ├── components/  # SearchBar, SituationCard, SituationGroup
│   │   ├── hooks/       # useSituationSearch
│   │   └── constants.ts # Pre-computed data
│   ├── situation-detail/ # Individual situation view
│   │   ├── components/  # Checklist, InlineScriptReveal, ConditionalAccordion, ActionButtons
│   │   ├── buildInlineFlow.ts # Normalises ChecklistStep[] → InlineFlowStep[]
│   │   ├── types.ts     # StepItem, ChecklistStep, ConditionalItem, SituationData
│   │   └── constants.ts # Inline fallback situation data
│   ├── quick-rights/    # Condensed rights reference
│   │   ├── components/  # RightsList, WarrantGrid, RememberCard
│   │   └── constants.ts # Rights data
│   ├── resources/       # External help links
│   │   ├── components/  # ResourceCard, ResourceSection
│   │   └── constants.ts # Resource data
│   ├── about/           # App info, privacy, sources
│   │   ├── components/  # InfoSection, FeedbackSection, etc.
│   │   └── constants.ts # Content data
│   └── settings/
├── lib/
│   ├── content.ts       # Async content loaders (JSON fetch + in-memory cache) - now includes loaders for situations, rights, resources, and about content
│   ├── hooks/
│   │   ├── useContent.ts # useSituations(), useRights(), useResources(), useAbout() hooks (initialize from inline fallback then fetch JSON)
│   │   └── useEnrichedResources.ts # Combines resources JSON with translation metadata into pre-translated sections
│   └── ...
└── types/               # TypeScript definitions

public/
├── content/
│   ├── en/
│   │   ├── situations.json  # All situation data (precached by SW)
│   │   ├── rights.json      # Core rights, warrants, reminders (precached by SW)
│   │   ├── resources.json   # Resource items (structural content)
│   │   └── about.json       # About page sources/metadata
│   └── es/
│       ├── situations.json  # Spanish situation data (precached by SW)
│       ├── rights.json      # Spanish rights data (precached by SW)
│       ├── resources.json   # Spanish resource items
│       └── about.json       # Spanish about sources
├── icons/                   # PWA icons (192, 512, maskable)
├── favicon.svg
└── manifest.webmanifest     # PWA manifest
```

## Contributing

### Adding a New Situation

1. Add the situation entry to `public/content/en/situations.json`
2. Add the inline fallback in `src/pages/situation-detail/constants.ts`
3. Add Spanish translation in `public/content/es/situations.json` (`script` values stay in English as keys into `SCRIPT_REGISTRY`)
4. Follow the `ChecklistStep` type in `src/pages/situation-detail/types.ts`
5. Test offline functionality after `npm run build && npm run preview`

Each checklist step follows this format:

```jsonc
{
  "text": "Step instruction text",           // required
  "script": "Exact words to say.",           // optional (0 or 1)
  "conditionals": [                          // optional (0 to many)
    {
      "heading": "If something happens",
      "steps": [
        { "text": "Sub-step text" },
        { "text": "Sub-step with script", "script": "Say this." }
      ]
    }
  ]
}
```

All `script` values must be registered in `SCRIPT_REGISTRY` (`src/lib/scripts.ts`) with a corresponding `esMeaning` for Spanish display.

### Component Development

All UI components should have Storybook stories:

```bash
npm run storybook
```

Include accessibility checks using the a11y addon.

### Code Style

- Use TypeScript strict mode
- Use `cn()` utility for conditional class names
- Follow existing patterns for accessibility (aria attributes, focus rings)
- Add `motion-reduce:` variants for animations
- Keep components small and focused

## Accessibility

This app is designed for use in high-stress situations:

- **Large text by default**: Optimized for readability in high-stress situations
- **Reduced motion**: Respects system preferences
- **Screen readers**: Full ARIA support
- **Keyboard navigation**: Consistent focus indicators
- **Tap targets**: Minimum 44x44px for touch

## Disclaimer

**This app does not provide legal advice.** Information is for educational purposes only. Laws and procedures vary by jurisdiction. When in doubt, consult a licensed attorney.

Content is reviewed periodically but may not reflect the most recent legal developments.

## Privacy

This app is designed with user safety as the top priority:

- No personal information collected
- No analytics or tracking
- No logging of which situations you view
- Only accessibility preferences stored locally
- All content stored locally on your device

## License

[MIT](LICENSE)
