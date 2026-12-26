import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

type Props = { menuOpen: boolean; setMenuOpen: (open: boolean) => void };
const links = [{ href: '/research', label: 'Research' }, { href: '/product', label: 'Operations' }, { href: '/company', label: 'Company' }, { href: '/contact', label: 'Contact' }];

export function SiteHeader({ menuOpen, setMenuOpen }: Props) {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <header className={`site-header ${compact ? 'is-compact' : ''}`}>
      <div className="header-inner">
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.slice(0, 2).map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <a className="brand-link brand-link-centre" href="/" aria-label="Vishn home"><BrandMark size={compact ? 30 : 36} /></a>
        <div className="header-actions">
          <nav className="desktop-nav desktop-nav-right" aria-label="Company navigation">
            {links.slice(2).map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
          <a className="header-cta" href="/product">Explore operations <span aria-hidden="true">↗</span></a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
        </div>
      </div>
      {menuOpen && <nav className="mobile-nav" id="mobile-primary-navigation" aria-label="Mobile navigation">
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label} <span aria-hidden="true">↗</span></a>)}
        <a href="/product" onClick={() => setMenuOpen(false)}>Explore operations <span aria-hidden="true">↗</span></a>
      </nav>}
    </header>
  );
}
