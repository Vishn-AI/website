import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

type Props = { menuOpen: boolean; setMenuOpen: (open: boolean) => void };
const links = [{ href: '/research', label: 'Research' }, { href: '/product', label: 'Products' }, { href: '/company', label: 'Company' }];

export function SiteHeader({ menuOpen, setMenuOpen }: Props) {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 18);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <header className={`site-header rh-site-header ${compact ? 'is-compact' : ''}`}>
      <div className="header-inner rh-header-inner">
        <a className="brand-link brand-link-centre" href="/" aria-label="Vishn home"><BrandMark size={38} /></a>
        <nav className="desktop-nav rh-primary-nav" aria-label="Primary navigation">
          {links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="header-actions rh-header-actions">
          <a className="rh-contact-link" href="/contact">Talk to Vishn <span aria-hidden="true">↗</span></a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
        </div>
      </div>
      {menuOpen && <nav className="mobile-nav rh-mobile-nav" id="mobile-primary-navigation" aria-label="Mobile navigation">
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label} <span aria-hidden="true">↗</span></a>)}
        <a href="/contact" onClick={() => setMenuOpen(false)}>Talk to Vishn <span aria-hidden="true">↗</span></a>
      </nav>}
    </header>
  );
}
