import { useEffect, useRef, useState } from 'react';

type Props = { menuOpen: boolean; setMenuOpen: (open: boolean) => void };
const leftNavigation = [
  { href: '/research', label: 'Research' },
  { href: '/systems', label: 'Systems' }
];
const rightNavigation = [
  { href: '/policy', label: 'Policy' },
  { href: '/company', label: 'Company' }
];

export function SiteHeader({ menuOpen, setMenuOpen }: Props) {
  const [compact, setCompact] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 18);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen, setMenuOpen]);

  return <header ref={headerRef} className={"site-header vishn-header vishn-header-centred " + (compact ? "is-compact " : "") + (menuOpen ? "menu-open" : "")}>
    <div className="vishn-header-inner">
      <nav className="vishn-primary-nav vishn-primary-nav-left" aria-label="Primary navigation">
        {leftNavigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <a className="vishn-brand vishn-brand-centred" href="/" aria-label="Vishn home">
        <img src="/vishn-mark.svg" alt="" width="34" height="34"/>
        <span>Vishn</span>
      </a>
      <nav className="vishn-primary-nav vishn-primary-nav-right" aria-label="Secondary navigation">
        {rightNavigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        <a className="vishn-header-action" href="/research">Read our research <span aria-hidden="true">↗</span></a>
      </nav>
      <button className="vishn-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="vishn-mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
    </div>
    {menuOpen && <nav className="vishn-mobile-nav" id="vishn-mobile-navigation" aria-label="Mobile navigation">
      {[...leftNavigation, ...rightNavigation].map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<span aria-hidden="true">↗</span></a>)}
      <a href="/research" onClick={() => setMenuOpen(false)}>Read our research <span aria-hidden="true">↗</span></a>
    </nav>}
  </header>;
}
