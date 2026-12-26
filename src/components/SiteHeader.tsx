import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

type Props = { menuOpen: boolean; setMenuOpen: (open: boolean) => void };
const leftLinks = [{ href: '/product', label: 'Conrad' }, { href: '/research', label: 'Research' }];
const rightLinks = [{ href: '/company', label: 'Company' }, { href: '/contact', label: 'Contact' }];

export function SiteHeader({ menuOpen, setMenuOpen }: Props) {
  const [compact, setCompact] = useState(false);
  const close = () => setMenuOpen(false);
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 48);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  const renderLinks = (items: typeof leftLinks) => items.map(link => <a key={link.href} href={link.href}>{link.label}</a>);
  return <header className={`site-header ${compact ? 'is-compact' : ''}`}>
    <div className="header-inner">
      <nav className="desktop-nav desktop-nav-left" aria-label="Primary navigation">{renderLinks(leftLinks)}</nav>
      <a className="brand-link brand-link-centre" href="/" aria-label="Vishn home">
        <BrandMark size={compact ? 30 : 43} />
      </a>
      <div className="header-actions">
        <nav className="desktop-nav desktop-nav-right" aria-label="Company navigation">{renderLinks(rightLinks)}</nav>
        <a className="header-cta" href="https://sesha.pages.dev/freight-dispute.html" target="_blank" rel="noreferrer">Open evaluator <span aria-hidden="true">↗</span></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
      </div>
    </div>
    {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
      {[...leftLinks, ...rightLinks].map(link => <a key={link.href} href={link.href} onClick={close}>{link.label}<span aria-hidden="true"></span></a>)}
      <a href="https://sesha.pages.dev/freight-dispute.html" target="_blank" rel="noreferrer" onClick={close}>Open evaluator <span aria-hidden="true"></span></a>
    </nav>}
  </header>;
}
