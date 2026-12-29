// Runs after both Vite builds: puts each page's own text into its HTML file, so it can be read
// before any script runs, and in browsers without 3D.
import fs from 'node:fs';
import path from 'node:path';
import { pages } from '../dist-ssr/prerender.js';

const ROOT = '<div id="root"></div>';
const shell = fs.readFileSync('dist/index.html', 'utf8');
if (!shell.includes(ROOT)) throw new Error('prerender: no empty root element in dist/index.html');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const swap = (html, find, put) => {
  if (!find.test(html)) throw new Error(`prerender: ${find} not found`);
  return html.replace(find, () => put);
};

for (const { file, html, title, description, ads = true } of pages) {
  let out = shell.replace(ROOT, () => `<div id="root">${html}</div>`);
  if (title) {
    out = swap(out, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
    out = swap(out, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`);
  }
  if (description) {
    out = swap(out, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />`);
    out = swap(out, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(description)}" />`);
  }
  if (!ads) out = swap(out, /\s*<script async src="https:\/\/pagead2[^>]*><\/script>/, '');
  const target = path.join('dist', file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, out);
  console.log(`prerender: ${file}, ${html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length} words`);
}
