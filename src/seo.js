// Everything search engines and link previews read, in one place.
// Used in the browser (to update the head on navigation) and at build time
// (scripts/prerender.js writes these tags into each page's static HTML).
import { areas, company, faqs, services } from './content.js';

export const SITE_URL = 'https://www.eroedgetechnologies.com';
const OG_IMAGE = `${SITE_URL}/og-image.png`;

const staticPages = {
  '/': {
    title: 'Software & App Development Company in Erode | Ero Edge Technologies',
    description:
      'Ero Edge Technologies, Erode: custom software, website and mobile app development, AI and digital marketing for businesses in Erode, Coimbatore and Tiruppur.',
    faqs,
  },
  '/About': {
    title: 'About Ero Edge Technologies | Software Company in Erode, Tamil Nadu',
    description:
      'Ero Edge Technologies Private Limited is a software development company in Erode building custom software, websites and apps for growing businesses.',
    crumb: 'About us',
  },
  '/Careers': {
    title: 'Careers at Ero Edge | Software Developer Jobs in Erode (Flutter, Laravel)',
    description:
      'Join Ero Edge Technologies in Erode. Open roles for Flutter and Laravel developers. Work on real products for real businesses.',
    crumb: 'Careers',
  },
  '/Contact': {
    title: 'Contact Ero Edge Technologies, Erode | Free Project Consultation',
    description:
      'Call +91 96981 43213, WhatsApp or email support@eroedgetechnologies.com. Visit our office at Laakini Towers, Vasuki Street, Erode, Tamil Nadu.',
    crumb: 'Contact',
    faqs,
  },
  '/Privacy': {
    title: 'Privacy Policy | Ero Edge Technologies',
    description: 'Privacy policy, disclaimer, linking policy and copyright notice for the Ero Edge Technologies website.',
    crumb: 'Privacy policy',
  },
};

const servicePages = Object.fromEntries(
  services.map((s) => [
    s.path,
    {
      title: s.metaTitle,
      description: s.metaDescription,
      crumb: s.name,
      service: s,
      faqs: s.faqs,
    },
  ]),
);

export const pages = { ...staticPages, ...servicePages };

export const notFound = {
  title: 'Page not found | Ero Edge Technologies',
  description: 'This page does not exist. Visit Ero Edge Technologies for software, website and mobile app development in Erode.',
  noindex: true,
};

// "/Software/" and "/Software" are the same page.
const norm = (path) => (path.length > 1 ? path.replace(/\/+$/, '') : path);

export const pageFor = (path) => pages[norm(path)] || notFound;

const canonical = (path) => (norm(path) === '/' ? `${SITE_URL}/` : `${SITE_URL}${norm(path)}`);

// ---------- Structured data (schema.org) ----------
const business = {
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#business`,
  name: company.legalName,
  alternateName: ['Ero Edge Technologies', 'Ero Edge', 'EroEdge Technologies'],
  description:
    'Software development company in Erode, Tamil Nadu offering custom software, website and web application development, mobile app development, AI solutions, machine learning and digital marketing.',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo512.png`,
  image: OG_IMAGE,
  email: company.email,
  telephone: '+91-96981-43213',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '483, 3rd Floor, Block No. 18, Laakini Towers, Vasuki Street',
    addressLocality: 'Erode',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  areaServed: areas.map((name) => ({ '@type': 'City', name })),
  knowsAbout: services.map((s) => s.name),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Software and digital services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, url: canonical(s.path) },
    })),
  },
  sameAs: company.social.map((s) => s.href),
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'Ero Edge Technologies',
  inLanguage: 'en-IN',
  publisher: { '@id': `${SITE_URL}/#business` },
};

export function structuredData(path) {
  const page = pageFor(path);
  const graph = [business, website];

  if (page.crumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: page.crumb, item: canonical(path) },
      ],
    });
  }

  if (page.service) {
    graph.push({
      '@type': 'Service',
      name: page.service.title,
      serviceType: page.service.name,
      description: page.description,
      url: canonical(path),
      provider: { '@id': `${SITE_URL}/#business` },
      areaServed: areas.map((name) => ({ '@type': 'City', name })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: page.service.name,
        itemListElement: page.service.offers.map((o) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: o.name, description: o.text },
        })),
      },
    });
  }

  if (page.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

// ---------- Head tags ----------
const esc = (v) =>
  String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Tag list shared by the build step (as HTML) and the browser (as DOM updates).
export function headTags(path) {
  const page = pageFor(path);
  const url = canonical(path);
  return {
    title: page.title,
    meta: [
      ['name', 'description', page.description],
      ['name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
      ['property', 'og:type', 'website'],
      ['property', 'og:site_name', 'Ero Edge Technologies'],
      ['property', 'og:locale', 'en_IN'],
      ['property', 'og:title', page.title],
      ['property', 'og:description', page.description],
      ['property', 'og:url', url],
      ['property', 'og:image', OG_IMAGE],
      ['property', 'og:image:width', '1200'],
      ['property', 'og:image:height', '630'],
      ['property', 'og:image:alt', 'Ero Edge Technologies, software company in Erode'],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', page.title],
      ['name', 'twitter:description', page.description],
      ['name', 'twitter:image', OG_IMAGE],
    ],
    canonical: page.noindex ? null : url,
    jsonLd: structuredData(path),
  };
}

export function headHtml(path) {
  const t = headTags(path);
  const lines = [`<title>${esc(t.title)}</title>`];
  t.meta.forEach(([attr, key, value]) => lines.push(`<meta ${attr}="${key}" content="${esc(value)}" data-seo />`));
  if (t.canonical) lines.push(`<link rel="canonical" href="${t.canonical}" data-seo />`);
  lines.push(
    `<script type="application/ld+json" data-seo>${JSON.stringify(t.jsonLd).replace(/</g, '\\u003c')}</script>`,
  );
  return lines.join('\n    ');
}

// Browser: bring the head in line with the current page after client-side navigation.
export function applyHead(path) {
  if (typeof document === 'undefined') return;
  const t = headTags(path);
  document.title = t.title;
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
  const frag = document.createDocumentFragment();
  t.meta.forEach(([attr, key, value]) => {
    const m = document.createElement('meta');
    m.setAttribute(attr, key);
    m.setAttribute('content', value);
    m.setAttribute('data-seo', '');
    frag.appendChild(m);
  });
  if (t.canonical) {
    const l = document.createElement('link');
    l.rel = 'canonical';
    l.href = t.canonical;
    l.setAttribute('data-seo', '');
    frag.appendChild(l);
  }
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.setAttribute('data-seo', '');
  s.textContent = JSON.stringify(t.jsonLd);
  frag.appendChild(s);
  document.head.appendChild(frag);
}
