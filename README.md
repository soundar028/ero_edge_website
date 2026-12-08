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
| `npm run build`   | Production build into `dist/`                 |
| `npm run preview` | Serves the `dist/` build locally to check it  |

## Where things live

| Path | What it holds |
| --- | --- |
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

## Deploying

The site uses clean URLs, so the host must send every unknown path to `index.html` (single-page-app fallback):

- **Netlify**: add a `public/_redirects` file containing `/*  /index.html  200`
- **Vercel**: works out of the box with the Vite preset
- **Apache / cPanel**: add an `.htaccess` that rewrites missing files to `index.html`

Build with `npm run build` and upload the contents of `dist/`.

The contact form opens the visitor's email app with the enquiry filled in. To collect enquiries directly, connect a form service (for example Formspree or a Google Apps Script web app) in `src/pages/Contact.jsx`.
