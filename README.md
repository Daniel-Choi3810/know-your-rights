# Know Your Rights

An offline-first Progressive Web App providing immediate, actionable guidance for people encountering law enforcement or immigration situations.

## Why This App?

In high-stress encounters, people need clear answers to "what do I do right now?" — not legal textbooks. This app delivers:

- **Step-by-step checklists** for common scenarios (someone at the door, traffic stops, workplace, detention)
- **Copyable scripts** — exact phrases to say
- **Works offline** — all content cached for when you need it most
- **No data collection** — your safety is the priority

## Features

- **Scenario Guides**: Actionable steps for encounters with law enforcement
- **Quick Rights**: 2-minute condensed guide for immediate reference
- **Multilingual**: English and Spanish support
- **Offline-First**: Full functionality without internet connection
- **Accessibility**: Large text mode, screen reader support, high contrast
- **Privacy-Focused**: No tracking, no logging, no personal data stored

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

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server at http://localhost:5173 |
| `npm run build` | Build for production to `dist/` |
| `npm run preview` | Preview production build at http://localhost:4173 |
| `npm run storybook` | Launch Storybook at http://localhost:6006 |
| `npm run build-storybook` | Build static Storybook |

## Tech Stack

- **Framework**: [Preact](https://preactjs.com/) with preact-iso
- **Build**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4
- **Components**: [Storybook](https://storybook.js.org/)
- **Testing**: Vitest + Playwright
- **PWA**: Workbox (via vite-plugin-pwa)

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/            # Route-level components
│   ├── Home/         # Scenario picker
│   ├── ScenariosIndex/
│   ├── ScenarioDetail/
│   ├── QuickRights/  # Condensed rights guide
│   ├── Resources/    # Hotlines, legal aid
│   └── Settings/     # Language, accessibility
├── hooks/            # Custom Preact hooks
├── stores/           # App state (nanostores)
└── utils/            # Helper functions

content/
├── en/scenarios/     # English content
├── es/scenarios/     # Spanish content
└── resources.json    # Hotlines, organizations
```

## Contributing

### Adding a New Scenario

1. Create a JSON file in `content/en/scenarios/`
2. Follow the schema in `claude.md`
3. Add Spanish translation in `content/es/scenarios/`
4. Test offline functionality

### Component Development

All UI components should have Storybook stories:

```bash
npm run storybook
```

Include accessibility checks using the a11y addon.

## Disclaimer

**This app does not provide legal advice.** Information is for educational purposes only. Laws and procedures vary by jurisdiction. When in doubt, consult a licensed attorney.

Content is reviewed periodically but may not reflect the most recent legal developments.

## Privacy

This app is designed with user safety as the top priority:

- No personal information collected
- No analytics or tracking by default
- No logging of which scenarios you view
- All content stored locally on your device

## License

[MIT](LICENSE)
