import TransformHero from '../components/TransformHero.jsx';
import { ClientStrip, Problems, Work, Capabilities, ProcessTimeline } from '../components/HomeSections.jsx';
import { Testimonials, Faq } from '../components/Blocks.jsx';
import usePageMeta from '../components/usePageMeta.js';

export default function Home() {
  usePageMeta(
    'Ero Edge Technologies | Custom software, web and mobile apps in Erode',
    'Ero Edge Technologies turns notebooks, spreadsheets and WhatsApp chats into software. Custom software, websites, mobile apps and AI tools for businesses in Erode, Coimbatore and across India.',
  );

  return (
    <>
      <TransformHero />
      <ClientStrip />
      <Problems />
      <Work />
      <Capabilities />
      <ProcessTimeline />
      <Testimonials dark />
      <Faq />
    </>
  );
}
