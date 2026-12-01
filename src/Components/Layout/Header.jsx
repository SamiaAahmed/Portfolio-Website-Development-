import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './Header.css';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  const navRef = useRef(null);
  const linkRefs = useRef([]);
  const { pathname } = useLocation();

  const activeIndex = links.findIndex((l) =>
    l.to === '/' ? pathname === '/' : pathname.startsWith(l.to)
  );
  const target = hovered ?? activeIndex;

  // measure the target link, and only update state if the numbers changed
  const movePill = useCallback(() => {
    const el = linkRefs.current[target];
    const next = el ? { x: el.offsetLeft, w: el.offsetWidth } : { x: 0, w: 0 };
    setPill((prev) => (prev.x === next.x && prev.w === next.w ? prev : next));
  }, [target]);

  useLayoutEffect(() => {
    movePill();
  }, [movePill]);

  // re-measure whenever the nav changes size (resize, media query, fonts loading)
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const observer = new ResizeObserver(movePill);
    observer.observe(nav);
    document.fonts?.ready.then(movePill);
    return () => observer.disconnect();
  }, [movePill]);

  // close the menu when the page changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // close the menu if the screen grows past the mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 821px)');
    const onChange = (e) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // lock scroll while the menu is open (Esc still works on keyboards)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className="header">
        <Link to="/" className="header-logo" aria-label="Home">
          S
        </Link>

        <nav ref={navRef} className="header-nav" onMouseLeave={() => setHovered(null)}>
          <span
            className="header-pill"
            style={{ transform: `translateX(${pill.x}px)`, width: pill.w }}
          />
          {links.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              ref={(el) => (linkRefs.current[i] = el)}
              className={`header-link ${i === target ? 'header-link--hot' : ''}`}
              onMouseEnter={() => setHovered(i)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          className={`header-menu-btn ${open ? 'header-menu-btn--open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <i />
          <i />
          <i />
        </button>
      </header>

      <div className={`menu-overlay ${open ? 'menu-overlay--open' : ''}`} aria-hidden={!open}>
        {links.map((l, i) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className="menu-link"
            style={{ '--i': i }}
            onClick={() => setOpen(false)}
          >
            <small>{String(i + 1).padStart(2, '0')}</small>
            {l.label}
          </NavLink>
        ))}
      </div>
    </>
  );
}