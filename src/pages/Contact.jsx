import { useState } from 'react';
import { PageHero, Faq } from '../components/Blocks.jsx';
import usePageMeta from '../components/usePageMeta.js';
import { company, services, whatsappLink } from '../content.js';

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`;

function MethodIcon({ kind }) {
  const paths = {
    wa: <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm4.3 12.2c-.2.6-1.1 1.1-1.6 1.1-.4.1-1 .1-3.2-.8-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.4-1-2.6s.6-1.9.9-2.1c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.2.1.6-.1 1.2Z" fill="currentColor" />,
    call: <path d="M6.6 3.5 9 3l1.6 4-2 1.4a12 12 0 0 0 7 7l1.4-2 4 1.6-.5 2.4a2 2 0 0 1-2 1.6A16 16 0 0 1 5 5.5a2 2 0 0 1 1.6-2Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M3.5 6.5 12 13l8.5-6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></>,
    pin: <><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="9" r="2.6" fill="currentColor" /></>,
  };
  return (
    <span className={`method-icon method-${kind}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" width="24" height="24">{paths[kind]}</svg>
    </span>
  );
}

// Drawn street map used where Google Maps can't be embedded (the static preview).
function MapArt() {
  return (
    <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="600" height="360" fill="#e8eef9" />
      <path d="M0 250c80-20 140 10 220-10s160-60 240-40 100 20 140 10v150H0Z" fill="#d4e8dc" />
      <path d="M-10 120 610 80M-10 260 610 300M150-10l60 380M420-10l-40 380" stroke="#fff" strokeWidth="18" />
      <path d="M-10 120 610 80M-10 260 610 300M150-10l60 380M420-10l-40 380" stroke="#c9d4ea" strokeWidth="2" strokeDasharray="10 10" />
      <path d="M0 190c120 10 200-30 300-20s200 40 300 30" stroke="#fff" strokeWidth="10" fill="none" />
      {[[40, 20, 80, 70], [250, 130, 110, 60], [460, 120, 100, 80], [30, 290, 100, 50], [250, 290, 90, 60], [470, 320, 110, 40]].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="6" fill="#d7e1fb" />
      ))}
      <circle cx="300" cy="170" r="46" fill="#2667ff" opacity="0.15" />
      <path d="M278 140a22 22 0 0 1 44 0c0 18-22 38-22 38s-22-20-22-38Z" fill="#e2573b" stroke="#0b1460" strokeWidth="2" />
      <circle cx="300" cy="140" r="8" fill="#fff" />
      <rect x="240" y="190" width="120" height="30" rx="15" fill="#0b1460" />
      <text x="300" y="210" fill="#fff" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="inherit">Ero Edge, Erode</text>
    </svg>
  );
}

const empty = { name: '', phone: '', email: '', service: '', message: '' };

export default function Contact() {
  usePageMeta(
    'Contact Ero Edge Technologies | Get a Quote',
    'Talk to Ero Edge Technologies about your software, website, app or marketing project. Call, WhatsApp or email us in Erode.',
  );
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // Opens the visitor's email app with the enquiry filled in. Swap for a form backend when one is set up.
  const submit = (e) => {
    e.preventDefault();
    const subject = `Project enquiry${form.service ? `: ${form.service}` : ''} from ${form.name}`;
    const body = `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service || 'Not sure yet'}\n\n${form.message}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <PageHero
        art="contact"
        title="Tell us what you want to build."
        intro="We usually reply within one working day. For a faster answer, message us on WhatsApp."
      />

      <section className="section">
        <div className="wrap contact-grid">
          <div className="contact-methods">
            {[
              { label: 'WhatsApp', icon: 'wa', value: 'Start a chat', href: whatsappLink('Hi Ero Edge, I would like to discuss a project.') },
              { label: 'Call', icon: 'call', value: company.phone, href: company.phoneHref },
              { label: 'Email', icon: 'mail', value: company.email, href: `mailto:${company.email}` },
            ].map((m) => (
              <a key={m.label} className="method" href={m.href}>
                <MethodIcon kind={m.icon} />
                <span>
                  <small>{m.label}</small>
                  <b>{m.value}</b>
                </span>
              </a>
            ))}
            <div className="method">
              <MethodIcon kind="pin" />
              <span>
                <small>Office</small>
                <address>
                  {company.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </span>
            </div>
          </div>

          <form className="contact-form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" autoComplete="name" value={form.name} onChange={update} required />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update} required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={update} required />
              </div>
            </div>
            <div className="field">
              <label htmlFor="service">What do you need?</label>
              <select id="service" name="service" value={form.service} onChange={update}>
                <option value="">Not sure yet</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="message">Tell us about your project</label>
              <textarea id="message" name="message" rows="5" value={form.message} onChange={update} required />
            </div>
            <button type="submit" className="btn btn-blue">Send enquiry</button>
            {sent && (
              <p className="form-note" role="status">
                Your email app should open with the enquiry ready to send. If it doesn’t, write to {company.email}.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="section dark map-section">
        <div className="wrap">
          <h2 className="section-title">Find our office</h2>
          <div className="map-card">
            <div className="map-info">
              <MethodIcon kind="pin" />
              <h3>{company.legalName}</h3>
              <address>
                {company.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <a className="btn btn-blue" href={mapsLink} target="_blank" rel="noreferrer">Get directions</a>
            </div>
            <div className="map-frame">
              {import.meta.env.VITE_HASH_ROUTER ? (
                <a className="map-fallback" href={mapsLink} target="_blank" rel="noreferrer">
                  <MapArt />
                  <span>Open the location in Google Maps</span>
                </a>
              ) : (
                <iframe
                  title="Ero Edge Technologies office on Google Maps"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=16&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <Faq />
    </>
  );
}
