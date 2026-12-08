import ServicePicker from '../components/ServicePicker.jsx';
import { ServiceIndex, Process, Testimonials, Faq } from '../components/Blocks.jsx';
import usePageMeta from '../components/usePageMeta.js';

export default function Home() {
  usePageMeta(
    'Ero Edge Technologies | Software, web and mobile development in Erode',
    'Ero Edge Technologies builds custom software, web apps, mobile apps and AI tools for growing businesses in Erode, Coimbatore and across India.',
  );

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>Software that fits the way your business works.</h1>
            <p className="lede">
              We are a software company in Erode. We build custom software, websites, mobile apps and AI tools for
              manufacturers, exporters and growing businesses across Tamil Nadu and beyond.
            </p>
          </div>
          <ServicePicker />
        </div>
      </section>

      <ServiceIndex />
      <Process />
      <Testimonials />
      <Faq />
    </>
  );
}
