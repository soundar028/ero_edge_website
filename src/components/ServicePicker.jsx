import { useState } from 'react';
import { Link } from 'react-router-dom';
import { services, whatsappLink } from '../content.js';

// Hero picker: choose a service, see what it covers, send a ready-written WhatsApp enquiry.
export default function ServicePicker() {
  const [slug, setSlug] = useState(services[0].slug);
  const active = services.find((s) => s.slug === slug);
  const message = `Hi Ero Edge, I need ${active.ask}. Can we talk?`;

  return (
    <div className="picker">
      <fieldset>
        <legend>What do you need built?</legend>
        <div className="picker-options">
          {services.map((s) => (
            <label key={s.slug} className={s.slug === slug ? 'is-active' : ''}>
              <input
                type="radio"
                name="service"
                value={s.slug}
                checked={s.slug === slug}
                onChange={() => setSlug(s.slug)}
              />
              {s.name}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="picker-result" aria-live="polite" key={slug}>
        <ul>
          {active.offers.map((o) => (
            <li key={o.name}>{o.name}</li>
          ))}
        </ul>
        <p className="picker-message">“{message}”</p>
        <div className="picker-actions">
          <a className="btn btn-mint" href={whatsappLink(message)}>Send on WhatsApp</a>
          <Link className="text-link-light" to={active.path}>More about {active.name.toLowerCase()}</Link>
        </div>
      </div>
    </div>
  );
}
