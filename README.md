# Ero Edge Technologies website

React 19 + Vite + React Router. No jQuery or Bootstrap.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Where things live

- `src/content.js`: all copy (services, testimonials, FAQs, jobs, contact details). Edit text here.
- `src/pages/ServicePage.jsx`: one template drives every service page (`/Software`, `/Web`, `/Mobile`, `/AI`, `/ML`, `/Digital`).
- `src/components/Layout.jsx`: shared header, footer and WhatsApp button.
- `src/components/ServicePicker.jsx`: the hero "What do you need built?" picker.
- `src/styles.css`: design tokens at the top, then components.

## Deploying

The site uses clean URLs, so the host must serve `index.html` for unknown paths (SPA fallback).
For a static preview without rewrites, build with `VITE_HASH_ROUTER=1 VITE_BASE=./ npm run build`.
