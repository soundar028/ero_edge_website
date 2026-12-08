import { Link } from 'react-router-dom';
import { PageHero } from '../components/Blocks.jsx';
import usePageMeta from '../components/usePageMeta.js';

export default function NotFound() {
  usePageMeta('Page not found | Ero Edge Technologies');
  return (
    <PageHero title="This page doesn’t exist." intro="The link may be old or mistyped. Try the home page or one of our services.">
      <div className="hero-actions">
        <Link className="btn btn-mint" to="/">Go to the home page</Link>
      </div>
    </PageHero>
  );
}
