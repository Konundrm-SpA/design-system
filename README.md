# Konundrm Design System

Source of [design.konundrm.cl](https://design.konundrm.cl): brand, design foundations, UI components and document guidelines for Konundrm SpA. Built with [Astro Starlight](https://starlight.astro.build).

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # regenerates tokens, then builds the static site into dist/
```

| Script | What it does |
| --- | --- |
| `npm run tokens` | Generates `src/styles/tokens.css` and `public/downloads/*` (CSS, SCSS, JSON, Tailwind) from `src/tokens/tokens.mjs`, and copies `src/styles/kn-ui.css`. |
| `npm run logos` | Regenerates every logo variant (SVG + PNG), the favicon and `public/downloads/konundrm-logos.zip` from `scripts/build-logos.mjs`. |

## Layout

- `src/tokens/tokens.mjs`: single source of truth for design tokens.
- `src/styles/kn-ui.css`: component library (`kn-*` classes), published as `/downloads/konundrm-ui.css`.
- `src/components/`: documentation components (`Demo`, `DoDont`, `Palette`, `LogoTile`…).
- `src/content/docs/`: site pages (MDX, in Spanish).
- `scripts/`: logo and token generators. Generated files are committed so the deploy needs no extra steps.

## Deploy

Cloudflare Pages (company account), build command `npm run build`, output directory `dist`, custom domain `design.konundrm.cl`.
