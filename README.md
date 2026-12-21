# Know Your Rights

An offline-first Progressive Web App providing immediate, actionable guidance for people encountering law enforcement or immigration situations.

## Why This App?

In high-stress encounters, people need clear answers to "what do I do right now?" — not legal textbooks. This app delivers:

- **Step-by-step checklists** for common situations (Someone is at my door, traffic stops, workplace, detention)
- **Copyable scripts** — exact phrases to say
- **Works offline** — all content cached for when you need it most
- **No personal data stored** — your safety is the priority

## Features

- **Situation Guides**: Inline flow checklists with numbered steps, collapsible "exact words" scripts, and conditional branches
- **Searchable Index**: Find situations quickly with real-time search
- **Copyable Scripts**: Tap-to-copy phrases with clipboard feedback and Spanish meaning display
- **Quick Rights**: Condensed guide with core rights, warrants info, and reminders
- **Resources**: External legal help, hotlines, and community support
- **About**: App info, privacy policy, sources, and feedback contact
- **Multilingual**: English (`en`), Spanish (`es`), Chinese (`zh`), Korean (`ko`), and Vietnamese (`vi`)
- **Offline-First**: Full functionality without internet connection
- **Accessibility**: Large text by default, screen reader support, reduced motion support
- **Privacy-Focused**: No logging of viewed situations, no personal data stored; page-view analytics via `@vercel/analytics`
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
| `npm run typecheck`       | Type-check with `tsc --noEmit`                    |
| `npm run lint`            | Lint `src/` with ESLint                           |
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
├── components/              # Reusable UI components
│   ├── Accordion/           # Live accordion used by the app
│   ├── Layout/              # Page layout wrapper
│   ├── TopNav/              # App header and segmented navigation
│   ├── ui/                  # shadcn/ui components
│   ├── LanguageSwitcher.tsx
│   ├── RightsCardFAB.tsx
│   ├── RightsCardModal.tsx
│   └── ...
├── context/                 # Preact contexts
│   ├── AccessibilityContext.tsx
│   └── LanguageContext.tsx
├── lib/                     # Utilities, content loaders, i18n
│   ├── content.ts           # Async JSON loaders + in-memory cache
│   ├── i18n/                # UI string dictionaries and useT()
│   ├── hooks/               # useContent, useNavigate, useRightsCard, etc.
│   ├── routes.ts
│   ├── scripts.ts
│   └── ...
├── pages/                   # Route-level components
│   ├── home/                # Situation picker
│   ├── situations-search/   # Searchable situation list
│   ├── situation-detail/    # Individual situation view
│   ├── rights/              # Condensed rights reference
│   ├── resources/           # External help links
│   ├── about/               # App info, privacy, sources
│   ├── qr/                  # QR code page
│   └── _404.tsx
├── types/                   # TypeScript definitions
├── index.tsx                # App entry point
└── style.css                # Global styles

public/
├── content/
│   ├── en/                  # situations.json, rights.json, resources.json
│   ├── es/
│   ├── zh/
│   ├── ko/
│   └── vi/
├── audio/                   # Script audio
├── icons/                   # PWA icons (192, 512, maskable)
├── qr/                      # QR code image and PDF
├── favicon.svg
└── manifest.webmanifest     # PWA manifest
```

## Contributing

### Adding a New Situation

1. Add the situation entry to `public/content/en/situations.json`
2. Add the inline fallback in `src/pages/situation-detail/constants.ts`
3. Add translations in `public/content/{es,zh,ko,vi}/situations.json` (`script` values stay in English as keys into `SCRIPT_REGISTRY`)
4. Follow the `ChecklistStep` type in `src/pages/situation-detail/types.ts`
5. Test offline functionality after `npm run build && npm run preview`

Each checklist step follows this format:

```jsonc
{
  "text": "Step instruction text", // required
  "script": "Exact words to say.", // optional (0 or 1)
  "conditionals": [
    // optional (0 to many)
    {
      "heading": "If something happens",
      "steps": [
        { "text": "Sub-step text" },
        { "text": "Sub-step with script", "script": "Say this." },
      ],
    },
  ],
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
- Page-view analytics via `@vercel/analytics`
- No logging of which situations you view
- Language and accessibility preferences stored locally
- All content stored locally on your device

## License

[MIT](LICENSE)
