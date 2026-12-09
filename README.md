# Ero Edge Technologies website

The company website for Ero Edge Technologies Private Limited, built with **React 19**, **Vite 7** and **React Router 7**. No jQuery or Bootstrap.

## Run it locally

You need Node.js 20 or newer (`node -v` to check).

```bash
npm install
npm run dev
```

Then open the address it prints (normally http://localhost:5173).

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Local development server with live reload     |
| `npm run build`   | Production build into `dist/`, with every page prerendered to HTML, plus `sitemap.xml` and `robots.txt` |
| `npm run preview` | Serves the `dist/` build locally to check it  |

## Where things live

| Path | What it holds |
| --- | --- |
| `src/seo.js` | **SEO**: page titles, descriptions, canonical URLs, social-sharing tags and Google structured data (business, services, FAQs, breadcrumbs). Change the domain in `SITE_URL` here. |
| `scripts/prerender.mjs` | Build step that writes each page as static HTML with its own SEO tags, plus the sitemap and robots.txt |
| `src/content.js` | **All the text**: services, case studies, problems, process steps, testimonials, FAQs, jobs, contact details. Edit copy here. |
| `src/components/Layout.jsx` | Header (plain at the top, floating pill on scroll), footer, WhatsApp button |
| `src/components/TransformHero.jsx` | Home hero: the order book → dashboard → mobile app window |
| `src/components/HomeSections.jsx` | Home sections: client strip, "Sound familiar?", Our work, What we build, project timeline |
| `src/components/Blocks.jsx` | Shared blocks: page hero, illustrated feature cards, testimonials, FAQ |
| `src/components/Illustrations.jsx` | Every SVG illustration on the site, keyed by feature name |
| `src/pages/` | One file per page. `ServicePage.jsx` drives all six service pages |
| `src/styles.css` | Design tokens at the top (colours, type sizes), then each section |
| `public/assets/img/work/` | Case-study screenshots |

### Adding or editing a case study
Add an entry to the `work` array in `src/content.js`. Entries with `featured: true` get the large layout with screenshots; put the images in `public/assets/img/work/`.

### Adding an illustration
Add an entry to the `art` map in `src/components/Illustrations.jsx` using the **exact same name** as the feature in `content.js`. It then appears automatically on that card.

## URLs

Old URLs are kept so existing links and Google results keep working:
`/Software`, `/Web`, `/Mobile`, `/AI`, `/ML`, `/Digital`, `/About`, `/Careers`, `/Contact`, `/Privacy`. `/Home` redirects to `/`.

## SEO

- Every page is **prerendered**: `dist/Software/index.html`, `dist/Contact/index.html` and so on contain the full page text and their own title, description, canonical link, Open Graph/Twitter tags and JSON-LD. Google and link previews (WhatsApp, LinkedIn, Facebook) read them without running JavaScript.
- `dist/sitemap.xml` and `dist/robots.txt` are generated on each build.
- `public/og-image.png` (1200×630) is the image shown when the site is shared.
- To change a page's title or description, edit `src/seo.js` (service pages use `metaTitle` and `metaDescription` in `src/content.js`).

After going live:
1. Add the site in **Google Search Console** and submit `https://www.eroedgetechnologies.com/sitemap.xml`.
2. Make sure the **Google Business Profile** website link points to `https://www.eroedgetechnologies.com/`.
3. Test a page in Google's Rich Results Test and share a link on WhatsApp to check the preview.

## Deploying

Run `npm run build` and upload the **contents** of `dist/`.

Each page exists as `dist/<Page>/index.html` and `dist/<Page>.html`, so `/Software` works on most hosts without extra setup:

- **Vercel**: configured by `vercel.json` (Vite, `npm run build`, output `dist`, clean URLs). No dashboard changes needed.
- **Netlify**: set the build command to `npm run build` and the publish directory to `dist`.
- **Apache / cPanel**: works as-is through the `Software/` folder. Add `ErrorDocument 404 /404.html` to `.htaccess` for the custom not-found page.

The contact form opens the visitor's email app with the enquiry filled in. To collect enquiries directly, connect a form service (for example Formspree or a Google Apps Script web app) in `src/pages/Contact.jsx`.
