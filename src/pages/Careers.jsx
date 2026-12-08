import { PageHero } from '../components/Blocks.jsx';
import usePageMeta from '../components/usePageMeta.js';
import { company, jobs, values } from '../content.js';

export default function Careers() {
  usePageMeta(
    'Careers at Ero Edge Technologies | Developer Jobs in Erode',
    'Join Ero Edge Technologies in Erode. See open roles for Flutter and Laravel developers.',
  );

  return (
    <>
      <PageHero
        title="Learn and grow with Ero Edge."
        intro="Work on real products for real businesses, alongside a talented team and leaders who will back you as you grow."
      />

      <section className="section">
        <div className="wrap split">
          <h2 className="section-title">Open positions</h2>
          {jobs.length ? (
            <ul className="jobs">
              {jobs.map((j) => (
                <li key={j.role}>
                  <div>
                    <h3>{j.role}</h3>
                    <p>{j.location}, {j.experience} experience</p>
                  </div>
                  <a
                    className="btn btn-blue"
                    href={`mailto:${company.email}?subject=${encodeURIComponent(`Application: ${j.role}`)}`}
                  >
                    Apply by email
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="prose">
              No openings right now. Send your CV to <a href={`mailto:${company.email}`}>{company.email}</a> and we
              will reach out when a role fits.
            </p>
          )}
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap split">
          <h2 className="section-title">What we value</h2>
          <dl className="feature-list">
            {values.map((v) => (
              <div key={v.name}>
                <dt>{v.name}</dt>
                <dd>{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
