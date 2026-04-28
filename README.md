# 🎨 Color Studio

A live color customization tool built with **React**, **Vite**, **Tailwind CSS**, and **shadcn/ui** components.

## Features

- **HSL color sliders** — Hue, Saturation, Lightness with live gradient tracks
- **Hex color input** — paste any hex value to instantly apply it
- **10 preset themes** — Violet, Rose, Amber, Emerald, Sky, Indigo, Fuchsia, Teal, Orange, Slate
- **Full palette generation** — 10 stops (50–900) auto-generated from your base color
- **Component preview** — buttons, badges, forms, progress bars, alerts, product cards — all live-themed
- **Color harmony** — Complementary, Triadic, Analogous, Split-Complementary, Tetradic
- **Contrast checker** — WCAG AA/AAA accessibility ratings for your palette
- **Export panel** — CSS variables, Tailwind config, and Design Tokens (JSON)
- **Dark mode toggle** — full dark mode support via Tailwind `dark:` classes
- **Copy on click** — click any swatch or code block to copy to clipboard

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Vite](https://vitejs.dev) | Build tool & dev server |
| [React 18](https://react.dev) | UI framework |
| [Tailwind CSS v3](https://tailwindcss.com) | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com) | Component patterns (Button, Card, Badge, etc.) |
| [class-variance-authority](https://cva.style) | Variant-driven component API |
| [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Conditional classnames |
| [lucide-react](https://lucide.dev) | Icon set |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
color-studio/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # Root layout
    ├── index.css             # Global styles + CSS variables
    ├── context/
    │   └── ColorContext.jsx  # Global color state (HSL, palette, dark mode)
    ├── lib/
    │   └── utils.js          # Color math, presets, utilities
    └── components/
        ├── Header.jsx
        ├── ColorControls.jsx
        ├── PaletteGrid.jsx
        ├── ComponentPreview.jsx
        ├── ExportPanel.jsx
        ├── ContrastChecker.jsx
        ├── HarmonyPanel.jsx
        └── ui/               # shadcn-style primitives
            ├── button.jsx
            ├── card.jsx
            ├── badge.jsx
            ├── slider.jsx
            ├── input.jsx
            ├── separator.jsx
            └── tooltip.jsx
```

## How Color Customization Works

The entire theme is driven by three CSS custom properties set dynamically on `:root`:

```css
--brand-h: <hue 0–360>
--brand-s: <saturation 0–100%>
--brand-l: <lightness 0–100%>
--primary: <h s% l%>   ← used by Tailwind's bg-primary etc.
```

When you move a slider, `ColorContext` updates these variables instantly, and all components re-render with the new color — zero re-mounts, just CSS.
