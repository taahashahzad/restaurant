# Verde — Restaurant Website (React + Vite)

A single-page restaurant site for "Verde," a pasta trattoria, built with
React, Vite, and Framer Motion.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## What's inside

- `src/components/Hero.jsx` — full-bleed animated hero
- `src/components/Story.jsx` — about section with scroll-reveal stats
- `src/components/Menu.jsx` — tabbed menu with animated category switch
- `src/components/Reserve.jsx` — hours + a reservation form (front-end only,
  no backend wired up — hook the `handleSubmit` function up to your booking
  API/email service of choice)
- `src/components/BranchDivider.jsx` — the signature hand-drawn olive-branch
  line animation used as a section divider
- `src/index.css` — design tokens (colors, fonts) as CSS variables

## Customizing

- Swap the copy, menu items/prices, and Unsplash image URLs for your own.
- Colors and fonts live in `src/index.css` under `:root`.
- Everything is plain CSS-in-JS (inline styles) plus small `<style>` blocks
  per component for hover states and responsive breakpoints — no Tailwind
  or CSS framework required.
