import { cpSync, mkdirSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * GitHub Pages for this username.github.io repo serves from `main` `/`.
 * Copy the Vite production build to the repository root so `.js` assets
 * are served with the correct MIME type (not `/src/main.tsx`).
 */
const root = process.cwd();
const dist = join(root, 'dist');

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html missing — run `npm run build` first');
  process.exit(1);
}

const assetsDir = join(root, 'assets');
if (existsSync(assetsDir)) {
  rmSync(assetsDir, { recursive: true, force: true });
}
mkdirSync(assetsDir, { recursive: true });

cpSync(join(dist, 'index.html'), join(root, 'index.html'));
cpSync(join(dist, 'assets'), assetsDir, { recursive: true });

for (const file of ['404.html', 'resume.pdf', 'favicon.ico', 'favicon.svg', 'favicon.png']) {
  const from = join(dist, file);
  if (existsSync(from)) {
    cpSync(from, join(root, file));
  }
}

console.log('Synced production build to repository root for GitHub Pages:');
console.log(' - index.html');
console.log(' - assets/', readdirSync(assetsDir).join(', '));
