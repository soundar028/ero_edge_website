import { Link } from 'react-router-dom';
import { process, services, testimonials, faqs } from '../content.js';
import { asset } from './usePageMeta.js';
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

export function Process() {
  return (
    <section className="section section-tint">
      <div className="wrap">
        <h2 className="section-title">How a project runs</h2>
        <ol className="process">
          {process.map((p) => (
            <li key={p.name}>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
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

export function Faq() {
  return (
    <section className="section section-tint">
      <div className="wrap faq-layout">
        <h2 className="section-title">Common questions</h2>
        <div className="faq">
          {faqs.map((f) => (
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
