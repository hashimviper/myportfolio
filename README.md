# Mohamed Hashim — Data Analyst Portfolio

Interactive portfolio for **Mohamed Hashim**, Data Analyst specializing in **Vehicle Telemetry, Signal Validation, and Anomaly Analytics**.

Two editions, both fully static and GitHub Pages–ready:

| Edition | File | Style |
|---|---|---|
| Dark (main) | `index.html` | Obsidian palette, glass cards, cyan/violet accents |
| Blueprint | `blueprint/index.html` | Light engineering-drawing style, EN/DE toggle, Impressum |

---

## Why the styling no longer "crashes" on GitHub Pages

The original pages loaded Tailwind through the **Play CDN** (`cdn.tailwindcss.com`), a runtime compiler that is not meant for production, plus Font Awesome and Google Fonts from third-party CDNs. If any of those were slow, blocked, or rate-limited, the page rendered unstyled.

Everything is now **local and precompiled**:

- `css/tailwind.css` / `css/tailwind-blueprint.css` — compiled Tailwind utilities (committed, so no build is needed to deploy)
- `vendor/fonts/` — self-hosted Outfit, JetBrains Mono, IBM Plex Sans/Mono (woff2)
- `vendor/fontawesome/` — self-hosted Font Awesome 6.5.1 (woff2 only)
- No external requests at all, and the page stays readable even if JavaScript fails.

## Features

- **Scroll reveal** for every section and card (staggered), with count-up metrics
- **Spotlight glow + subtle 3D tilt** on cards following the cursor, plus an ambient cursor glow
- **Case-study modals**: click a whole card or the button; Previous/Next buttons and ← → keys; Esc to close; focus is trapped and restored
- **Project filters** with live counts
- **Scroll-spy** navigation (top nav + floating dock) and a scroll-progress bar
- **CV modal** with PDF download and print-friendly output
- One-click copy for email/phone with toast feedback (works on `file://` too)
- Respects `prefers-reduced-motion`; keyboard accessible (skip link, focus rings, ARIA dialogs)

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Editing styles

Tailwind classes are compiled ahead of time. After adding or changing utility classes in the HTML/JS:

```bash
npm install        # first time only
npm run build      # rebuilds css/tailwind.css and css/tailwind-blueprint.css
```

Then commit the regenerated CSS files. Custom component styles live in `css/style.css` (dark) and `css/blueprint.css`.

## Project structure

```
index.html              dark edition
blueprint/index.html    blueprint edition
css/                    style.css, blueprint.css, fonts*.css, compiled tailwind*.css
js/                     main.js, blueprint.js
vendor/                 self-hosted fonts and Font Awesome
src/tailwind.css        Tailwind entry file
tailwind.*.config.js    Tailwind configs (one per edition)
assets/                 CV PDFs
```
