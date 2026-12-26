import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';
type Props = { menuOpen: boolean; setMenuOpen: (open: boolean) => void };
const links = [{ href: '/research', label: 'Research' }, { href: '/product', label: 'Sesha' }, { href: '/company', label: 'Company' }, { href: '/contact', label: 'Contact' }];
export function SiteHeader({ menuOpen, setMenuOpen }: Props) {
  const [compact, setCompact] = useState(false);
  useEffect(() => { const update=()=>setCompact(window.scrollY>40); update(); window.addEventListener('scroll',update,{passive:true}); return()=>window.removeEventListener('scroll',update); }, []);
  return <header className={`site-header ${compact?'is-compact':''}`}><div className="header-inner"><nav className="desktop-nav">{links.slice(0,2).map(x=><a key={x.href} href={x.href}>{x.label}</a>)}</nav><a className="brand-link brand-link-centre" href="/" aria-label="Vishn home"><BrandMark size={compact?30:40}/></a><div className="header-actions"><nav className="desktop-nav desktop-nav-right">{links.slice(2).map(x=><a key={x.href} href={x.href}>{x.label}</a>)}</nav><a className="header-cta" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open Sesha ↗</a><button className="menu-toggle" type="button" aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?'Close':'Menu'}</button></div></div>{menuOpen&&<nav className="mobile-nav">{links.map(x=><a key={x.href} href={x.href} onClick={()=>setMenuOpen(false)}>{x.label} ↗</a>)}<a href="https://sesha.pages.dev">Open Sesha ↗</a></nav>}</header>;
}