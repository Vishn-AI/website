import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

type Props = { menuOpen: boolean; setMenuOpen: (open: boolean) => void };
const links = [{ href: '/research', label: 'Research' }, { href: '/product', label: 'Product' }, { href: '/company', label: 'Company' }];

export function SiteHeader({ menuOpen, setMenuOpen }: Props) {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 52);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header className={`site-header vh-header ${compact ? 'is-compact' : ''}`}>
    <div className="vh-header-inner">
      <a className="vh-brand" href="/" aria-label="Vishn home"><BrandMark size={34} withWordmark={false}/><span className="vh-brand-name">VISHN</span></a>
      <nav className="vh-nav" aria-label="Primary navigation">{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
      <div className="vh-header-actions"><a className="vh-contact" href="/contact">Contact <span aria-hidden="true">↗</span></a><button className="menu-toggle vh-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button></div>
    </div>
    {menuOpen && <nav className="mobile-nav vh-mobile-nav" id="mobile-primary-navigation" aria-label="Mobile navigation">{links.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label} <span aria-hidden="true">↗</span></a>)}<a href="/contact" onClick={() => setMenuOpen(false)}>Contact <span aria-hidden="true">↗</span></a></nav>}
  </header>;
}
