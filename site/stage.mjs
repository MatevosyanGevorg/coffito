import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { coffees } from './coffee.mjs';
import './build.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = fileURLToPath(new URL('../dist/', import.meta.url));
const pages = ['index.html', '404.html', 'coffee/index.html',
  ...coffees.map(({ slug }) => `coffee/${slug}/index.html`)];
const styles = 'site/site.css';
const publicFiles = new Set([...pages, styles, 'site/site.js', 'site/entrance.js', 'site/cart.js', 'site/motion.js']);

for (const file of [...pages, styles]) {
  const source = await readFile(join(root, file), 'utf8');
  for (const [path] of source.matchAll(/canvas\/(?:media|docs\/studio-fonts|engine\/fonts)\/[a-z0-9_.-]+/gi)) {
    publicFiles.add(path);
    if (path.endsWith('.woff2')) publicFiles.add(join(dirname(path), 'OFL.txt'));
  }
}

await rm(output, { recursive: true, force: true });
await Promise.all([...publicFiles].map(async file => {
  const destination = join(output, file);
  await mkdir(dirname(destination), { recursive: true });
  if (file === '404.html') {
    const page = await readFile(join(root, file), 'utf8');
    await writeFile(destination, page.replace('<head>', '<head><base href="/">'));
  } else {
    await copyFile(join(root, file), destination);
  }
}));
