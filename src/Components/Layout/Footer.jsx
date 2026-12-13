import { Link } from 'react-router-dom';
import { reducedMotion } from '../../lib/motion';
import './Footer.css';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });

  return (
    <footer className="footer">
      <div className="footer_main">
        <p className="footer_tagline">
          UX/UI designer <span>who also codes.</span>
        </p>

        <nav className="footer_nav" aria-label="Footer">
          {links.map((l, i) => (
            <Link key={l.to} to={l.to} className="footer_link">
              <small>{String(i + 1).padStart(2, '0')}</small>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>

      <p className="footer_word" aria-hidden="true">
        Samia
      </p>

      <div className="footer_bottom">
        <p>© 2026 Samia · Designed and built with React and Supabase</p>
        <button type="button" className="footer_top" onClick={toTop} aria-label="Back to top">
          ↑
        </button>
      </div>
    </footer>
  );
}