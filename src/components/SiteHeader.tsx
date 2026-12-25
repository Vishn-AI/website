import { useState } from 'react';
import { BrandMark } from './BrandMark';

type Props = { menuOpen: boolean; setMenuOpen: (open: boolean) => void };
const links = [{ href: '/product', label: 'Product' }, { href: '/research', label: 'Research' }, { href: '/company', label: 'Company' }, { href: '/contact', label: 'Contact' }];

export function SiteHeader({ menuOpen, setMenuOpen }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => { setOpen(false); setMenuOpen(false); };
  return <header className="site-header">
    <div className="header-inner">
      <a className="brand-link" href="/" aria-label="Vishn AI home"><BrandMark size={36} /></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <div className="header-actions">
        <a className="header-cta" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Explore Sesha <span aria-hidden="true">↗</span></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
      </div>
    </div>
    {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
      {links.map(link => <a key={link.href} href={link.href} onClick={close}>{link.label}<span>↗</span></a>)}
      <a href="https://sesha.pages.dev" target="_blank" rel="noreferrer" onClick={close}>Explore Sesha <span>↗</span></a>
    </nav>}
  </header>;
}
