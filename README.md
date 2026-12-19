# Monetunes — artist-led hero concept

An independent React 18 + TypeScript + Vite demo using Tailwind CSS 4 and
Framer Motion. The hero combines original editorial artist imagery, condensed
typography and Monetunes' red, black and white identity.

## Run

Node.js 22.12+:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5173/ (or the address Vite prints).

## Structure

- `src/app/`: page composition and reduced-motion policy.
- `src/components/layout/`: navigation and reusable content container.
- `src/components/BrandMark.tsx`: custom SVG brand approximation.
- `src/features/hero/`: hero, demo search and responsive feature stylesheet.
- `src/assets/artist-hero.webp`: locally bundled original generated portrait.
- `src/config/`: official onward links.
- `src/styles/`: base styles and Tailwind design tokens.
- `docs/design-direction.md`: visual intent and validation notes.

## Commands

- `npm run build`: TypeScript check and production bundle.
- `npm run check`: type, ESLint and formatting validation.
- `npm run format`: format source and documentation.
- `npm run preview`: serve production output.

## Interaction

The artist search demonstrates input and feedback; it explicitly identifies itself
as a concept and links to Monetunes' official calculator. It does not send the
artist input to a backend or invent results. Navigation links point to the official
site. Mobile navigation supports Escape dismissal and returns focus to its toggle.
Reduced motion disables image entrance movement and pointer depth.

## Assets and attribution

The portrait was generated for this demo and depicts a fictional musician; it is
not a client endorsement. The optimized WebP is included in the repository.
Barlow Condensed, Manrope and DM Sans are locally hosted Fontsource packages under
the SIL Open Font License, included in each package. Society names use text, not
redistributed official logos. Replace the custom brand mark with an authorized
original for production. Service claims reference https://www.monetunes.com/.

## Deployment

Vercel/Netlify Vite preset: build `npm run build`, output `dist`. No environment
variables required. Search indexing is intentionally disabled for this independent
evaluation demo. It has not been published. Git operations remain with the owner.

## Artist slideshow

Three original generated portraits rotate every 6.5 seconds, synchronized with
REWARDS / FUTURE / SUCCESS and their supporting copy. Assets are eager-loaded;
autoplay starts once all three are loaded. Manual selection pauses the slideshow;
the play control resumes it. Autoplay pauses in hidden tabs and stays disabled
when reduced motion is requested. Edit pairings and duration in
`src/features/hero/hero.slides.ts`.
