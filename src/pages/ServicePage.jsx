import { Link } from 'react-router-dom';
import { ServiceIndex } from '../components/Blocks.jsx';
import Illustration, { HeroIllustration } from '../components/Illustrations.jsx';
import usePageMeta from '../components/usePageMeta.js';
import { whatsappLink } from '../content.js';

function FeatureCards({ items }) {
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

export default function ServicePage({ service }) {
  usePageMeta(service.metaTitle, service.metaDescription);
  const message = `Hi Ero Edge, I need ${service.ask}. Can we talk?`;

  return (
    <>
      <section className="page-hero svc-hero">
        <div className="wrap svc-hero-grid">
          <div>
            <h1>{service.title}</h1>
            <p className="lede">{service.intro}</p>
            <div className="hero-actions">
              <a className="btn btn-mint" href={whatsappLink(message)}>Discuss on WhatsApp</a>
              <Link className="btn btn-ghost-light" to="/Contact">Request a quote</Link>
            </div>
          </div>
          <div className="svc-hero-art">
            <HeroIllustration slug={service.slug} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="section-title">What we offer</h2>
          <FeatureCards items={service.offers} />
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <h2 className="section-title">What you can expect</h2>
          <FeatureCards items={service.qualities} />
        </div>
      </section>

      <ServiceIndex heading="Other services" exclude={service.slug} />
    </>
  );
}
