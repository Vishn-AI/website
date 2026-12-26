import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';
import { Link, useRoute } from '../router';

export const navLinks = [
  { href: '/research', label: 'Research' },
  { href: '/product', label: 'Operations' },
  { href: '/company', label: 'Company' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const { pathname } = useRoute();
  const [overHero, setOverHero] = useState(pathname === '/');
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    const update = () => {
      setCompact(window.scrollY > 24);
      setOverHero(pathname === '/' && window.scrollY < window.innerHeight - 90);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  const dark = overHero && !menuOpen;
  return (
    <header className={`site-header ${compact ? 'is-compact' : ''} ${dark ? 'on-dark' : ''}`}>
      <div className="header-inner">
        <Link className="brand-link" to="/" aria-label="Vishn home"><BrandMark size={30} /></Link>
        <nav className="desktop-nav" aria-label="Primary">
          {navLinks.map(l => <Link key={l.href} to={l.href} aria-current={pathname === l.href ? 'page' : undefined}>{l.label}</Link>)}
        </nav>
        <Link className="header-cta" to="/product#workbench">Try the workbench</Link>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(o => !o)}>
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>
      {menuOpen && <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile">
        {navLinks.map(l => <Link key={l.href} to={l.href} onClick={() => setMenuOpen(false)}>{l.label}</Link>)}
        <Link to="/product#workbench" onClick={() => setMenuOpen(false)}>Try the workbench</Link>
      </nav>}
    </header>
  );
}
