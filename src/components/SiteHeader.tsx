import { BrandMark } from './BrandMark';

type Props = { menuOpen: boolean; setMenuOpen: (open: boolean) => void };
const links = [{ href: '/research', label: 'Research' }, { href: '/intelligence', label: 'Intelligence' }, { href: '/product', label: 'Products' }, { href: '/perspectives', label: 'Perspectives' }, { href: '/company', label: 'Company' }];

export function SiteHeader({ menuOpen, setMenuOpen }: Props) {
  const close = () => setMenuOpen(false);
  return <header className="site-header">
    <div className="header-inner">
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <a className="brand-link" href="/" aria-label="Vishn home"><BrandMark size={30} /></a>
      <div className="header-actions">
        <a className="header-cta" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open Sesha <span aria-hidden="true">↗</span></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
      </div>
    </div>
    {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
      {links.map(link => <a key={link.href} href={link.href} onClick={close}>{link.label}<span aria-hidden="true">↗</span></a>)}
      <a href="https://sesha.pages.dev" target="_blank" rel="noreferrer" onClick={close}>Open Sesha <span aria-hidden="true">↗</span></a>
    </nav>}
  </header>;
}
