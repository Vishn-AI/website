import { useEffect, useRef, useState } from 'react';

type Props = { menuOpen: boolean; setMenuOpen: (open: boolean) => void };

const navigation = [
  { href: '/research', label: 'Research' },
  { href: '/research#methods', label: 'Methods' },
  { href: '/company', label: 'Company' },
  { href: '/product', label: 'Explore systems' },
];

export function SiteHeader({ menuOpen, setMenuOpen }: Props) {
  const [compact, setCompact] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 48);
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
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen, setMenuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header ref={headerRef} className={`site-header vh-header ${compact ? 'is-compact' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="vh-header-inner">
        <nav className="vh-nav vh-nav-left" aria-label="Research navigation">
          {navigation.slice(0, 2).map(link => <a key={link.label} href={link.href}>{link.label}</a>)}
        </nav>

        <a className="vh-brand" href="/" aria-label="Vishn AI home">
          <span className="vh-brand-word">VISHN AI</span>
          <img className="vh-brand-logo" src="/vishn-logo.webp" alt="" width="34" height="34" />
        </a>

        <nav className="vh-nav vh-nav-right" aria-label="Company navigation">
          {navigation.slice(2).map(link => <a key={link.label} href={link.href}>{link.label}</a>)}
        </nav>

        <button
          className="vh-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <nav className="vh-mobile-nav" id="mobile-primary-navigation" aria-label="Primary navigation">
          {navigation.map(link => (
            <a key={link.label} href={link.href} onClick={closeMenu}>
              {link.label}<span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
