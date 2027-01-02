import { useEffect, useState } from 'react';

const navigation = [
  { href: '/research', label: 'Research' },
  { href: '/policy', label: 'Policy' },
  { href: '/company', label: 'Company' },
  { href: '/systems', label: 'Systems' },
];

export function SiteHeader() {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 28);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return <header className={compact ? 'site-header vh-header is-compact' : 'site-header vh-header'}>
    <div className="vh-header-inner">
      <nav className="vh-nav" aria-label="Primary navigation">
        {navigation.slice(0, 2).map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <a className="vh-brand" href="/" aria-label="Vishn home">
        <span className="vh-brand-word" aria-label="V/SHN">V<span className="vh-brand-bend">/</span>SHN</span>
        <img className="vh-brand-logo" src="/vishn-mark.svg" alt="" width="28" height="28" />
      </a>
      <nav className="vh-nav vh-nav-right" aria-label="Primary navigation">
        {navigation.slice(2).map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <button
        className="vh-menu-toggle"
        type="button"
        aria-controls="mobile-primary-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(open => !open)}
      >{menuOpen ? 'Close' : 'Menu'}</button>
      {menuOpen && <nav className="vh-mobile-nav" id="mobile-primary-navigation" aria-label="Mobile primary navigation">
        {navigation.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
          <span>{link.label}</span>
          <span className="vh-mobile-nav-mark" aria-hidden="true"><svg viewBox="0 0 16 12"><path d="M1 6h13M9 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
        </a>)}
      </nav>}
    </div>
  </header>;
}
