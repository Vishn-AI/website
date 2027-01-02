import { useEffect, useState } from 'react';

const navigation = [
  { href: '/research', label: 'Research' },
  { href: '/systems', label: 'Systems' },
  { href: '/company', label: 'Company' },
  { href: '/policy', label: 'Principles' },
];

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark
    ? <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.4"/><path d="M10 1.6v2M10 16.4v2M1.6 10h2M16.4 10h2M4.05 4.05l1.42 1.42m9.06 9.06 1.42 1.42m0-11.9-1.42 1.42m-9.06 9.06-1.42 1.42" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
    : <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16.8 12.1A7 7 0 0 1 7.9 3.2a7.2 7.2 0 1 0 8.9 8.9Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function SiteHeader() {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    try { return window.localStorage.getItem('vishn-theme') === 'dark'; }
    catch { return false; }
  });

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 28);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { window.localStorage.setItem('vishn-theme', dark ? 'dark' : 'light'); } catch { /* storage may be unavailable */ }
  }, [dark]);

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
      <div className="vh-header-tools">
        <nav className="vh-nav vh-nav-right" aria-label="Company navigation">
          {navigation.slice(2).map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <button className="vh-theme-toggle" type="button" onClick={() => setDark(value => !value)} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} aria-pressed={dark} title={dark ? 'Light theme' : 'Dark theme'}>
          <ThemeIcon dark={dark}/><span>{dark ? 'Light' : 'Dark'}</span>
        </button>
        <button className="vh-menu-toggle" type="button" aria-controls="mobile-primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? 'Close' : 'Menu'}</button>
      </div>
      {menuOpen && <nav className="vh-mobile-nav" id="mobile-primary-navigation" aria-label="Mobile primary navigation">
        {navigation.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
          <span>{link.label}</span><span className="vh-mobile-nav-mark" aria-hidden="true">↗</span>
        </a>)}
      </nav>}
    </div>
  </header>;
}
