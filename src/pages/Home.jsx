import TransformHero from '../components/TransformHero.jsx';
import { ClientStrip, Problems, Work, Capabilities, ProcessTimeline } from '../components/HomeSections.jsx';
import { Testimonials, Faq, AreasServed } from '../components/Blocks.jsx';

export default function Home() {
  return (
    <>
      <TransformHero />
      <ClientStrip />
      <Problems />
      <Work />
      <Capabilities />
      <ProcessTimeline />
      <Testimonials dark />
      <AreasServed />
      <Faq />
    </>
  );
}
