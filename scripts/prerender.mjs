// Runs after `vite build`: renders every page to static HTML with its own
// title, description, canonical URL, social tags and structured data, then
// writes sitemap.xml and robots.txt. Search engines and link previews read
// these files directly, without running JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const server = await import(pathToFileURL(path.join(root, 'dist-server', 'entry-server.js')).href);
const { render, headHtml, pages } = server;
const { SITE_URL } = await import(pathToFileURL(path.join(root, 'src', 'seo.js')).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--seo-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html is missing the <!--seo--> marker or the empty root div');
}

const page = (url) =>
  template.replace('<!--seo-->', headHtml(url)).replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`);

const write = (file, html) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};

const routes = Object.keys(pages);
for (const url of routes) {
  const html = page(url);
  if (url === '/') {
    write(path.join(dist, 'index.html'), html);
  } else {
    // Both forms, so /Software works on hosts that map folders or .html files.
    write(path.join(dist, url.slice(1), 'index.html'), html);
    write(path.join(dist, `${url.slice(1)}.html`), html);
  }
  console.log(`prerendered ${url}`);
}
write(path.join(dist, '404.html'), page('/__not-found__'));
console.log('prerendered 404.html');

const today = new Date().toISOString().slice(0, 10);
const priority = (url) => (url === '/' ? '1.0' : url === '/Privacy' ? '0.3' : url === '/Contact' ? '0.8' : '0.9');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (url) => `  <url>
    <loc>${url === '/' ? `${SITE_URL}/` : `${SITE_URL}${url}`}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority(url)}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
write(path.join(dist, 'sitemap.xml'), sitemap);
write(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`wrote sitemap.xml (${routes.length} pages) and robots.txt`);
