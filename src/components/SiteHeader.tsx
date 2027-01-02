import { useEffect, useState } from 'react';

const navigation = [
  { href: '/research', label: 'Research' },
  { href: '/policy', label: 'Policy' },
  { href: '/company', label: 'Company' },
  { href: '/systems', label: 'Systems' },
];

export function SiteHeader() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 28);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header className={compact ? 'site-header vh-header is-compact' : 'site-header vh-header'}>
    <div className="vh-header-inner">
      <nav className="vh-nav" aria-label="Primary navigation">
        {navigation.slice(0, 2).map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <a className="vh-brand" href="/" aria-label="Vishn home">
        <span className="vh-brand-word">V/SHN</span>
        <img className="vh-brand-logo" src="/vishn-mark.svg" alt="" width="28" height="28" />
      </a>
      <nav className="vh-nav vh-nav-right" aria-label="Primary navigation">
        {navigation.slice(2).map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
    </div>
  </header>;
}
