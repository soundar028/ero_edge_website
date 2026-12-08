import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { clients, problems, process, services, stack, work } from '../content.js';
import { asset } from './usePageMeta.js';
import Illustration from './Illustrations.jsx';

export function ClientStrip() {
  // Rendered twice so the loop is seamless; the copy is hidden from screen readers.
  const row = (hidden) => (
    <ul className="strip-row" aria-hidden={hidden || undefined}>
      {clients.map((c) => <li key={c}>{c}</li>)}
    </ul>
  );
  return (
    <section className="strip" aria-label="Clients we have worked with">
      <p className="strip-label wrap">Businesses that run on our work</p>
      <div className="strip-track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

export function Problems() {
  return (
    <section className="section dark">
      <div className="wrap">
        <h2 className="section-title">Sound familiar?</h2>
        <ul className="probs">
          {problems.map((p) => (
            <li key={p.before}>
              <p className="prob-before">{p.before}</p>
              <svg className="prob-arrow" viewBox="0 0 40 12" aria-hidden="true">
                <path d="M0 6h36M31 1l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <p className="prob-after">{p.after}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Cover({ kind, client }) {
  if (kind === 'chit') {
    // 20 monthly instalments, 13 paid: an abstract picture of a chit cycle, not a screen from the app
    return (
      <div className="cover cover-chit">
        <div className="chit-dots" aria-hidden="true">
          {Array.from({ length: 20 }, (_, i) => <span key={i} className={i < 13 ? 'is-paid' : ''} />)}
        </div>
        <span className="cover-word">{client}</span>
      </div>
    );
  }
  if (kind === 'marble') {
    return (
      <div className="cover cover-marble">
        <svg viewBox="0 0 400 240" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-10 60 C 80 40, 120 120, 200 90 S 330 30, 420 70" />
          <path d="M-10 170 C 60 150, 140 210, 230 170 S 340 120, 420 160" />
          <path d="M120 -10 C 140 60, 100 120, 160 250" className="thin" />
        </svg>
        <span className="cover-word serif">{client}</span>
      </div>
    );
  }
  if (kind === 'cashew') {
    return (
      <div className="cover cover-cashew">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path d="M84 22c-24-10-56 0-64 28-6 22 6 44 26 48 12 2 18-6 14-14-4-7-14-8-16-18-2-12 10-22 24-20 10 2 18 8 26 4 8-6 0-24-10-28Z" />
        </svg>
        <span className="cover-word">{client}</span>
      </div>
    );
  }
  return (
    <div className="cover cover-hill">
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <circle cx="320" cy="60" r="26" className="sun" />
        <path d="M0 240 L0 170 C 80 150, 140 100, 220 80 C 280 100, 330 140, 400 150 L400 240 Z" className="far" />
        <path d="M0 240 L0 200 C 100 185, 180 160, 260 175 C 320 186, 360 200, 400 196 L400 240 Z" className="near" />
        <rect x="212" y="62" width="16" height="18" className="temple" />
        <path d="M208 62 L220 50 L232 62 Z" className="temple" />
      </svg>
      <span className="cover-word">{client}</span>
    </div>
  );
}

export function Work() {
  const featured = work.filter((w) => w.featured);
  const rest = work.filter((w) => !w.featured);
  return (
    <section className="section" id="work">
      <div className="wrap">
        <h2 className="section-title">Our work</h2>

        {featured.map((w, idx) => (
          <article key={w.slug} className={`case${idx % 2 ? ' case-flip' : ''}`}>
            <div className="case-media">
            <div className="case-shots">
              {w.images.map((img, i) => (
                <figure key={img.src} className={`shot shot-${i}`}>
                  <div className="shot-bar" aria-hidden="true"><i /><i /><i /></div>
                  <img src={asset(img.src)} alt={img.alt} loading="lazy" />
                </figure>
              ))}
              {w.gallery && (
                <div className="case-gallery">
                  {w.gallery.map((img) => (
                    <figure key={img.src} className="shot">
                      <img src={asset(img.src)} alt={img.alt} loading="lazy" />
                    </figure>
                  ))}
                </div>
              )}
            </div>
            <p className="swipe-hint">Swipe to see more screens</p>
            {w.note && <p className="case-note">{w.note}</p>}
            </div>
            <div className="case-body">
              <p className="case-meta">{w.client}, {w.location}</p>
              <h3>{w.title}</h3>
              <dl className="case-csr">
                <div><dt>Challenge</dt><dd>{w.challenge}</dd></div>
                <div><dt>What we built</dt><dd>{w.solution}</dd></div>
                <div><dt>Result</dt><dd>{w.outcome}</dd></div>
              </dl>
              <ul className="chips">
                {w.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
              {w.url && (
                <a className="text-link" href={w.url} target="_blank" rel="noreferrer">
                  Visit {w.url.replace('https://www.', '')}
                </a>
              )}
            </div>
          </article>
        ))}

        <ul className="work-grid">
          {rest.map((w) => (
            <li key={w.slug}>
              {w.image ? (
                <div className="cover cover-shot">
                  <img src={asset(w.image.src)} alt={w.image.alt} loading="lazy" />
                </div>
              ) : (
                <Cover kind={w.cover} client={w.client} />
              )}
              <p className="case-meta">{w.kind ? `${w.kind} for ${w.sector.toLowerCase()}` : w.sector}, {w.location}</p>
              <h3>{w.title}</h3>
              {w.url && (
                <a className="text-link" href={w.url} target="_blank" rel="noreferrer">
                  Visit {w.url.replace('https://www.', '')}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Capabilities() {
  return (
    <section className="section dark">
      <div className="wrap">
        <h2 className="section-title">What we build</h2>
        <ul className="service-index">
          {services.map((s) => (
            <li key={s.slug}>
              <Link to={s.path}>
                <span className="service-name">{s.name}</span>
                <span className="service-short">{s.short}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="stack">
          <h3>Tools we work with</h3>
          <ul className="chips chips-dark">
            {stack.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ProcessTimeline() {
  const ref = useRef(null);
  useEffect(() => {
    const items = ref.current?.querySelectorAll('li') ?? [];
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-reached'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-reached')),
      { rootMargin: '0px 0px -35% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section section-tint">
      <div className="wrap split">
        <div>
          <h2 className="section-title">How a project runs</h2>
          <p className="prose">From the first call to launch day, you always know what is happening and what comes next.</p>
        </div>
        <ol className="timeline" ref={ref}>
          {process.map((p) => (
            <li key={p.name}>
              <div className="step-text">
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </div>
              <div className="step-art">
                <Illustration name={p.name} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
