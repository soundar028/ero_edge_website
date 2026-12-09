import { Link } from 'react-router-dom';
import { PageHero } from '../components/Blocks.jsx';

export default function NotFound() {
  return (
    <PageHero title="This page doesn’t exist." intro="The link may be old or mistyped. Try the home page or one of our services.">
      <div className="hero-actions">
        <Link className="btn btn-mint" to="/">Go to the home page</Link>
      </div>
    </PageHero>
  );
}
