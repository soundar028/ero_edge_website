import { Link } from 'react-router-dom';
import { PageHero, ServiceIndex } from '../components/Blocks.jsx';
import usePageMeta from '../components/usePageMeta.js';
import { whatsappLink } from '../content.js';

export default function ServicePage({ service }) {
  usePageMeta(service.metaTitle, service.metaDescription);
  const message = `Hi Ero Edge, I need ${service.ask}. Can we talk?`;

  return (
    <>
      <PageHero title={service.title} intro={service.intro}>
        <div className="hero-actions">
          <a className="btn btn-mint" href={whatsappLink(message)}>Discuss on WhatsApp</a>
          <Link className="btn btn-ghost-light" to="/Contact">Request a quote</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <h2 className="section-title">What we offer</h2>
          <dl className="feature-list">
            {service.offers.map((o) => (
              <div key={o.name}>
                <dt>{o.name}</dt>
                <dd>{o.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap split">
          <h2 className="section-title">What you can expect</h2>
          <dl className="feature-list">
            {service.qualities.map((o) => (
              <div key={o.name}>
                <dt>{o.name}</dt>
                <dd>{o.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ServiceIndex heading="Other services" exclude={service.slug} />
    </>
  );
}
