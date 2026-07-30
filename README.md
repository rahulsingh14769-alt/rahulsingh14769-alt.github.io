# Portfolio Website

Personal portfolio for **Rahul Singh**, Senior Java Fullstack Developer.

**Live site:** https://rahulsingh14769-alt.github.io/

## Stack

- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion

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
