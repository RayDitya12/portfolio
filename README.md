# Portfolio

Single-page portfolio for Rayhan Aditya. Built with Vite, React 19, TypeScript,
Tailwind CSS v4, Framer Motion and Lenis. Fonts (Inter, Space Grotesk, JetBrains Mono)
are self-hosted through @fontsource, so the site makes no requests to a font CDN.

## Running it

```bash
npm install
npm run dev
```

`npm run build` type-checks and bundles to `dist/`. `npm run lint` runs oxlint.

## Where things are

- `src/data/content.ts` — every piece of copy, the project list, skills and links
- `src/components/` — one file per section: Intro, Ticker, Work, About, Skills, Contact
- `src/components/ui/Bits.tsx` — the shared pieces: section mark, reveal wrapper, cover plate
- `src/hooks/` — theme, smooth scroll, local clock
- `src/index.css` — design tokens for both themes, grain, grid guides

Dark is the default. The chosen mode is stored in `localStorage` and applied in
`index.html` before the first paint so there is no flash of the wrong theme.

## Status

The work entries and skill groups are still placeholders. Rows without a URL render as
plain text rather than dead links, so nothing points at a page that does not exist yet.
