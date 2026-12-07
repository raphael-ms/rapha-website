// Runs after `vite build` and `vite build --ssr`: injects prerendered HTML into dist/index.html,
// writes dist/llms.txt, and stamps the sitemap with the build date.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, llmsTxt } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const indexPath = path.join(dist, 'index.html');
const html = await readFile(indexPath, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);
await writeFile(indexPath, html.replace(marker, `<div id="root">${render()}</div>`));

await writeFile(path.join(dist, 'llms.txt'), llmsTxt());

const sitemapPath = path.join(dist, 'sitemap.xml');
const today = new Date().toISOString().slice(0, 10);
const sitemap = await readFile(sitemapPath, 'utf8');
await writeFile(sitemapPath, sitemap.replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${today}</lastmod>`));

await rm(ssrDir, { recursive: true, force: true });
console.log('prerender: wrote index.html, llms.txt, sitemap.xml');
