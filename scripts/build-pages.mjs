import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { build } from 'vite';

const outDir = 'dist-pages';
await build({ base: '/allaboutastronomy/', build: { outDir } });

// Static hosting needs an entry point on a direct visit to each route.
for (const route of ['game', 'universe', 'anatomy']) {
  await mkdir(`${outDir}/${route}`, { recursive: true });
  await copyFile(`${outDir}/index.html`, `${outDir}/${route}/index.html`);
}
await writeFile(`${outDir}/.nojekyll`, '');
