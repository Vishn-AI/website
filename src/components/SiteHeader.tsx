import { useEffect, useState } from 'react';

type Props = { menuOpen: boolean; setMenuOpen: (open: boolean) => void };
const links = [
  { href: '/research', label: 'Research' },
  { href: '/research#methods', label: 'Methods' },
  { href: '/company', label: 'Commitments' }
];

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
      <nav className="vh-nav vh-nav-start" aria-label="Primary navigation">{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
      <a className="vh-brand" href="/" aria-label="Vishn home">
        <img src="/vishn-logo.webp" alt="" />
        <span>V/SHN</span>
      </a>
      <div className="vh-header-actions"><a className="vh-contact" href="/product">Explore VIDH <span aria-hidden="true">↗</span></a><button className="vh-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button></div>
    </div>
    {menuOpen && <nav className="vh-mobile-nav" id="mobile-primary-navigation" aria-label="Mobile navigation">{links.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label} <span aria-hidden="true">↗</span></a>)}<a href="/product" onClick={() => setMenuOpen(false)}>Explore VIDH ↗</a></nav>}
  </header>;
}
