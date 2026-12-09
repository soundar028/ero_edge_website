import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { clients, problems, process, services, stack, work } from '../content.js';
import { asset } from './usePageMeta.js';
import Illustration, { HeroIllustration, Sketch } from './Illustrations.jsx';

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
              <div className="prob-side prob-side-before">
                <Sketch id={p.id} />
                <p className="prob-before">{p.before}</p>
              </div>
              <svg className="prob-arrow" viewBox="0 0 40 12" aria-hidden="true">
                <path d="M0 6h36M31 1l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <div className="prob-side prob-side-after">
                <Illustration name={`after-${p.id}`} />
                <p className="prob-after">{p.after}</p>
              </div>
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
  return null;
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
                <div className="mini-shots">
                  <figure className="shot mini-main">
                    <div className="shot-bar" aria-hidden="true"><i /><i /><i /></div>
                    <img src={asset(w.image.src)} alt={w.image.alt} loading="lazy" />
                  </figure>
                  {w.side && (
                    <figure className="shot mini-side">
                      <div className="shot-bar" aria-hidden="true"><i /><i /><i /></div>
                      <img src={asset(w.side.src)} alt={w.side.alt} loading="lazy" />
                    </figure>
                  )}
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
                <span className="service-art"><HeroIllustration slug={s.slug} /></span>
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
