import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { company, services, whatsappLink } from '../content.js';
import { asset } from './asset.js';
import { applyHead } from '../seo.js';

// Goes to the "Our work" section on the home page from anywhere, without a hash URL
// (hash URLs clash with the router in the static preview).
export function useGoToWork() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (e) => {
    e?.preventDefault();
    if (pathname === '/') {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/', { state: { scrollTo: 'work' } });
    }
  };
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesRef = useRef(null);
  const { pathname, hash } = useLocation();
  const goToWork = useGoToWork();

  // Plain bar at the top of the page; floating pill once the visitor scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!servicesOpen) return undefined;
    const close = (e) => {
      if (e.key === 'Escape' || (e.type === 'pointerdown' && !servicesRef.current?.contains(e.target))) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', close);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', close);
    };
  }, [servicesOpen]);

  const onServicePage = services.some((s) => s.path === pathname);
  const pill = ({ isActive }) => `pill-link${isActive ? ' is-active' : ''}`;

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <div className="bar">
        <Link to="/" className="brand" aria-label="Ero Edge Technologies home">
          <img className="logo-on-dark" src={asset('assets/img/logo/ero_edge_logo_light.webp')} alt="Ero Edge Technologies" width="635" height="205" />
          <img className="logo-on-light" src={asset('assets/img/logo/ero_edge_logo.webp')} alt="" width="635" height="205" />
        </Link>

        <nav id="site-nav" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main">
          <div className="pill-track">
            <NavLink to="/" end className={pill}>Home</NavLink>
            <div className="nav-services" ref={servicesRef}>
              <button
                className={`pill-link${onServicePage ? ' is-active' : ''}`}
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={() => setServicesOpen((o) => !o)}
              >
                Services
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
              <ul id="services-menu" className={`services-menu${servicesOpen ? ' is-open' : ''}`}>
                {services.map((s) => (
                  <li key={s.slug}>
                    <NavLink to={s.path}>
                      <strong>{s.name}</strong>
                      <span>{s.short}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
            <a href="/" onClick={goToWork} className="pill-link">Our work</a>
            <NavLink to="/About" className={pill}>About</NavLink>
            <NavLink to="/Careers" className={pill}>Careers</NavLink>
            <NavLink to="/Contact" className={pill}>Contact</NavLink>
          </div>
        </nav>

        <div className="bar-actions">
          <a className="icon-btn" href={`mailto:${company.email}`} aria-label={`Email ${company.email}`}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M3.5 6.5 12 13l8.5-6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
          </a>
          <Link to="/Contact" className="talk-btn">
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Let’s talk
          </Link>
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-lead">
          <p className="footer-big">Have something in mind? Let’s build it.</p>
          <div className="footer-actions">
            <a className="btn btn-mint" href={whatsappLink('Hi Ero Edge, I would like to discuss a project.')}>
              Chat on WhatsApp
            </a>
            <a className="btn btn-ghost-light" href={`mailto:${company.email}`}>{company.email}</a>
          </div>
        </div>

        <div className="footer-grid">
          <div>
            <p className="footer-title">Visit</p>
            <address>
              {company.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <a href={company.phoneHref}>{company.phone}</a>
          </div>
          <div>
            <p className="footer-title">Services</p>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link to={s.path}>{s.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-title">Company</p>
            <ul>
              <li><Link to="/About">About us</Link></li>
              <li><Link to="/Careers">Careers</Link></li>
              <li><Link to="/Contact">Contact</Link></li>
              <li><Link to="/Privacy">Privacy policy</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer-title">Follow</p>
            <ul>
              {company.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} {company.legalName}. Software, website and mobile app development company in
          Erode, Tamil Nadu.
        </p>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname, state } = useLocation();
  useEffect(() => {
    applyHead(pathname);
  }, [pathname]);
  useEffect(() => {
    if (state?.scrollTo) {
      requestAnimationFrame(() => document.getElementById(state.scrollTo)?.scrollIntoView({ block: 'start' }));
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, state]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <a
        className="wa-float"
        href={whatsappLink('Hi Ero Edge, I found you on your website and would like to talk.')}
        aria-label="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"
          />
        </svg>
      </a>
    </>
  );
}
