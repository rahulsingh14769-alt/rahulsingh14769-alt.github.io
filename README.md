# Portfolio Website

Personal portfolio for **Rahul Singh**, Senior Java Fullstack Developer.

**Live site:** https://rahulsingh14769-alt.github.io/

## Stack

- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion

## Features

- Dark-first glassmorphism UI with theme switcher
- Typewriter hero + floating tech badges
- Filterable bento skills grid
- Collapsible experience timeline
- Project cards with architecture deep-dive modal
- Interactive terminal (`help`, `skills`, `contact`, `cat experience.txt`)
- Contact form with validation + availability indicator
- Cursor follow effect (toggleable) and scroll progress FAB

## Develop

```bash
npm install
npm run dev
```

## Build & GitHub Pages

This repo is a `username.github.io` site, so Pages serves from the **`main` branch root**.
After building, production files must live at the repo root (not `/src/main.tsx`).

```bash
npm run pages   # build + sync dist → root index.html + assets/
```

Commit the synced root `index.html` and `assets/` so the live site loads real `.js` modules.
For local development, `npm run dev` restores the Vite entry from `index.vite.html`.
