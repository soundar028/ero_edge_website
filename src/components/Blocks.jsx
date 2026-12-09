import { Link } from 'react-router-dom';
import { areas, services, testimonials, faqs } from '../content.js';
import { asset } from './asset.js';
import Illustration, { HeroIllustration } from './Illustrations.jsx';

export function PageHero({ title, intro, children, art }) {
  if (!art) {
    return (
      <section className="page-hero">
        <div className="wrap">
          <h1>{title}</h1>
          {intro && <p className="lede">{intro}</p>}
          {children}
        </div>
      </section>
    );
  }
  return (
    <section className="page-hero svc-hero">
      <div className="wrap svc-hero-grid">
        <div>
          <h1>{title}</h1>
          {intro && <p className="lede">{intro}</p>}
          {children}
        </div>
        <div className="svc-hero-art">
          <HeroIllustration slug={art} />
        </div>
      </div>
    </section>
  );
}

export function FeatureCards({ items }) {
  return (
    <ul className="feature-cards">
      {items.map((o) => (
        <li key={o.name}>
          <Illustration name={o.name} />
          <h3>{o.name}</h3>
          <p>{o.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function ServiceIndex({ heading = 'What we build', exclude }) {
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="section-title">{heading}</h2>
        <ul className="service-index">
          {services
            .filter((s) => s.slug !== exclude)
            .map((s) => (
              <li key={s.slug}>
                <Link to={s.path}>
                  <span className="service-art"><HeroIllustration slug={s.slug} /></span>
                  <span className="service-name">{s.name}</span>
                  <span className="service-short">{s.short}</span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

export function Testimonials({ dark = false }) {
  return (
    <section className={`section${dark ? ' dark' : ''}`}>
      <div className="wrap">
        <h2 className="section-title">What clients say</h2>
        <div className="quotes">
          {testimonials.map((t) => (
            <figure key={t.name} className="quote">
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                {t.logo ? (
                  <img src={asset(t.logo)} alt="" width="40" height="40" />
                ) : (
                  <span className="initial" aria-hidden="true">{t.org[0]}</span>
                )}
                <span>
                  <strong>{t.name}</strong>
                  {t.org}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ items = faqs, title = 'Common questions', tint = true }) {
  return (
    <section className={`section${tint ? ' section-tint' : ''}`}>
      <div className="wrap faq-layout">
        <h2 className="section-title">{title}</h2>
        <div className="faq">
          {items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AreasServed() {
  return (
    <section className="section areas">
      <div className="wrap areas-grid">
        <div>
          <h2 className="section-title">A software company in Erode, working across Tamil Nadu</h2>
          <p className="prose">
            Ero Edge Technologies is a software development company based in Erode. We build custom software,
            websites, mobile apps and AI tools for manufacturers, textile and export businesses, traders, clinics
            and service companies, and we meet clients in person around Erode or work online with businesses anywhere
            in India.
          </p>
        </div>
        <div>
          <h3 className="areas-title">Places we work with businesses</h3>
          <ul className="area-chips">
            {areas.map((a) => (
              <li key={a}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" fill="currentColor" />
                  <circle cx="12" cy="9" r="2.6" fill="#fff" />
                </svg>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
