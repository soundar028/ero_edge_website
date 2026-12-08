import { useState } from 'react';
import { PageHero, Faq } from '../components/Blocks.jsx';
import usePageMeta from '../components/usePageMeta.js';
import { company, services, whatsappLink } from '../content.js';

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
        title="Tell us what you want to build."
        intro="We usually reply within one working day. For a faster answer, message us on WhatsApp."
      />

      <section className="section">
        <div className="wrap contact-grid">
          <div className="contact-methods">
            <div>
              <h2>WhatsApp</h2>
              <a href={whatsappLink('Hi Ero Edge, I would like to discuss a project.')}>Start a chat</a>
            </div>
            <div>
              <h2>Call</h2>
              <a href={company.phoneHref}>{company.phone}</a>
            </div>
            <div>
              <h2>Email</h2>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </div>
            <div>
              <h2>Office</h2>
              <address>
                {company.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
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

      <section className="map">
        <iframe
          title="Ero Edge Technologies office on Google Maps"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <Faq />
    </>
  );
}
