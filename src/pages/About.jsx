import { PageHero, Testimonials } from '../components/Blocks.jsx';
import usePageMeta from '../components/usePageMeta.js';

const strengths = [
  {
    name: 'Practical innovation',
    text: 'We use new technology where it solves a real problem for you, not for its own sake.',
  },
  {
    name: 'One team, many skills',
    text: 'Software, web, mobile, AI, machine learning and marketing under one roof, so nothing gets lost between vendors.',
  },
  {
    name: 'Your goals first',
    text: 'We work as a partner. We take time to understand your business before we write a line of code.',
  },
];

const commitments = [
  { name: 'Quality', text: 'Every release is tested before it reaches you.' },
  { name: 'On-time delivery', text: 'We agree on deadlines up front and keep to them.' },
  { name: 'Always improving', text: 'We keep learning so your product stays current.' },
];

export default function About() {
  usePageMeta(
    'About Ero Edge Technologies | Software Company in Erode',
    'Ero Edge Technologies is a software development company in Erode, Tamil Nadu, helping businesses grow with custom digital solutions.',
  );

  return (
    <>
      <PageHero
        title="A software team from Erode, building for businesses everywhere."
        intro="Ero Edge Technologies Private Limited was founded on a simple belief: technology should make running a business easier. We design and build the software, websites and apps that help our clients work faster and grow."
      />

      <section className="section">
        <div className="wrap split">
          <h2 className="section-title">Our mission</h2>
          <div className="prose">
            <p>
              To give growing businesses the kind of software that used to be available only to large companies:
              tools that are built around their work, easy for their teams to use, and ready for what comes next.
            </p>
            <p>
              Our developers, designers and strategists bring experience across industries, and every project gets
              the same care whether it is a five-page website or a factory-wide system.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap split">
          <h2 className="section-title">What sets us apart</h2>
          <dl className="feature-list">
            {strengths.map((s) => (
              <div key={s.name}>
                <dt>{s.name}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2 className="section-title">Our commitment</h2>
          <dl className="feature-list">
            {commitments.map((s) => (
              <div key={s.name}>
                <dt>{s.name}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
