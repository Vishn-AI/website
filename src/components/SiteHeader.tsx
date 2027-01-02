import { useEffect, useState } from 'react';

const navigation = [
  { href: '/research', label: 'Research' },
  { href: '/policy', label: 'Principles' },
  { href: '/company', label: 'Company' },
  { href: '/systems', label: 'Systems' },
];

export function SiteHeader() {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 28);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem('vishn-theme');
    const initial = saved === 'dark' || saved === 'light' ? saved : 'light';
    setDark(initial === 'dark');
    document.documentElement.dataset.theme = initial;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', initial === 'dark' ? '#171714' : '#f8f3e8');
  }, []);

  const toggleTheme = () => {
    const next = dark ? 'light' : 'dark';
    setDark(next === 'dark');
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem('vishn-theme', next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#171714' : '#f8f3e8');
  };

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
        <span className="vh-brand-word" aria-label="Vishn">V<span className="vh-brand-bend">/</span>SHN</span>
        <img className="vh-brand-logo" src="/vishn-mark.svg" alt="" width="28" height="28" />
      </a>
      <nav className="vh-nav vh-nav-right" aria-label="Primary navigation">
        {navigation.slice(2).map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        <button className="vh-theme-toggle" type="button" onClick={toggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
          <svg viewBox="0 0 20 20" aria-hidden="true">{dark ? <><circle cx="10" cy="10" r="3.4"/><path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4m8.8 8.8 1.4 1.4m0-11.6-1.4 1.4m-8.8 8.8-1.4 1.4"/></> : <path d="M16.8 13.1A7 7 0 0 1 6.9 3.2 7.1 7.1 0 1 0 16.8 13.1Z"/>}</svg>
        </button>
      </nav>
      <div className="vh-mobile-controls">
        <button className="vh-theme-toggle" type="button" onClick={toggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
          <svg viewBox="0 0 20 20" aria-hidden="true">{dark ? <><circle cx="10" cy="10" r="3.4"/><path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4m8.8 8.8 1.4 1.4m0-11.6-1.4 1.4m-8.8 8.8-1.4 1.4"/></> : <path d="M16.8 13.1A7 7 0 0 1 6.9 3.2 7.1 7.1 0 1 0 16.8 13.1Z"/>}</svg>
        </button>
        <button className="vh-menu-toggle" type="button" aria-controls="mobile-primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? 'Close' : 'Menu'}</button>
      </div>
      {menuOpen && <nav className="vh-mobile-nav" id="mobile-primary-navigation" aria-label="Mobile primary navigation">
        {navigation.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
          <span>{link.label}</span><span className="vh-mobile-nav-mark" aria-hidden="true"><svg viewBox="0 0 16 12"><path d="M1 6h13M9 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
        </a>)}
      </nav>}
    </div>
  </header>;
}
