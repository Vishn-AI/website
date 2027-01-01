import { useEffect, useRef, useState } from 'react';

type Props = { menuOpen: boolean; setMenuOpen: (open: boolean) => void };
const navigation = [
  { href: '/research', label: 'Research' },
  { href: '/policy', label: 'Policy' },
  { href: '/company', label: 'Company' },
  { href: '/systems', label: 'Systems' },
];

export function SiteHeader({ menuOpen, setMenuOpen }: Props) {
  const [compact, setCompact] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 12);
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    const onPointerDown = (event: PointerEvent) => { if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false); };
    document.addEventListener('keydown', onKeyDown); document.addEventListener('pointerdown', onPointerDown);
    return () => { document.removeEventListener('keydown', onKeyDown); document.removeEventListener('pointerdown', onPointerDown); };
  }, [menuOpen, setMenuOpen]);
  return <header ref={headerRef} className={`site-header vh-header anth-header ${compact ? 'is-compact' : ''} ${menuOpen ? 'menu-open' : ''}`}>
    <div className="vh-header-inner anth-header-inner">
      <a className="vh-brand anth-brand" href="/" aria-label="Vishn home"><img className="vh-brand-logo" src="/vishn-mark.svg" alt="" width="32" height="32"/><span className="vh-brand-word">Vishn</span></a>
      <nav className="vh-nav anth-nav" aria-label="Primary navigation">{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
      <a className="anth-header-cta" href="/research">Explore research <span aria-hidden="true">↗</span></a>
      <button className="vh-menu-toggle anth-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
    </div>
    {menuOpen && <nav className="vh-mobile-nav anth-mobile-nav" id="mobile-primary-navigation" aria-label="Mobile navigation">
      {navigation.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<span aria-hidden="true">↗</span></a>)}
      <a href="/research" onClick={() => setMenuOpen(false)}>Explore research <span aria-hidden="true">↗</span></a>
    </nav>}
  </header>;
}
