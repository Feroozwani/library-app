# Library App

A professional KPI/Asset Library UI built with React + Next.js.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Folder Structure

```
library-app/
├── public/                        # Static assets (favicon, images)
├── src/
│   ├── App.jsx                    # Root app entry
│   ├── index.js                   # Barrel exports
│   │
│   ├── pages/
│   │   └── LibraryPage.jsx        # Main Library page (orchestrator)
│   │
│   ├── components/
│   │   ├── AssetCard.jsx          # Individual asset card
│   │   ├── AssetGrid.jsx          # Grid layout + section headers
│   │   ├── SearchBar.jsx          # Search input + dropdown
│   │   ├── TabNav.jsx             # Featured / KPI / Layouts / Storyboards tabs
│   │   │
│   │   ├── modals/
│   │   │   ├── ModalShell.jsx     # Shared modal wrapper (header controls + footer CTA)
│   │   │   ├── ModalHeader.jsx    # Shared modal title, badge, description, tags
│   │   │   ├── AssetModal.jsx     # Routes asset to the correct typed modal
│   │   │   ├── KPIModal.jsx       # KPI-specific modal content
│   │   │   ├── LayoutModal.jsx    # Layout-specific modal content
│   │   │   ├── StoryboardModal.jsx # Storyboard-specific modal content
│   │   │   └── RequestModal.jsx   # Request access form modal
│   │   │
│   │   └── ui/                    # Reusable primitive UI components
│   │       ├── Badge.jsx          # TypeBadge, Tag
│   │       ├── Button.jsx         # Button, IconButton
│   │       ├── BusinessQuestions.jsx # Business questions grid
│   │       ├── Icons.jsx          # All SVG icons
│   │       └── InfoTile.jsx       # Stat/info tile
│   │
│   ├── hooks/
│   │   ├── useLibrary.js          # All library page state & handlers
│   │   └── useFavorite.js         # Favorite toggle state
│   │
│   ├── data/
│   │   └── assets.js              # Mock asset data, TABS constant, type maps
│   │
│   └── styles/
│       └── tokens.js              # Design tokens (colors, fonts, radii, shadows)
│
├── package.json
└── README.md
```

---

## Architecture Decisions

| Decision | Rationale |
|---|---|
| Typed modals (`KPIModal`, `LayoutModal`, `StoryboardModal`) | Each asset type has distinct fields; avoids one giant if/else modal |
| `ModalShell` wraps all modals | Shared controls (close, copy link, favorite CTA) DRY'd up |
| `useLibrary` hook | Separates all page state from JSX; makes `LibraryPage` a clean orchestrator |
| Design tokens in `styles/tokens.js` | Single source of truth for all colors, radii, shadows, fonts |
| Barrel `index.js` | Clean imports from anywhere in the project |
| No UI libraries | Per spec — only styling via inline styles and design tokens |

---

## Key Features

- **Search** with live filtering, recent searches, and "request it" fallback
- **Tab navigation**: Featured, KPI, Layouts, Storyboards
- **Typed asset modals** with type-specific fields and business questions
- **Favorite** toggle per modal session
- **Request modal** with asset type selector, name, reason — success state on submit
- **Accessible** keyboard navigation (Enter to search, Escape closes modals)
