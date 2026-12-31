import { useEffect, useRef, useState } from 'react';
type Props={menuOpen:boolean;setMenuOpen:(open:boolean)=>void};
const nav=[{href:'/research',label:'Research'},{href:'/conjectures',label:'Conjectures'},{href:'/product',label:'Systems'},{href:'/policy',label:'Policy'}];
export function SiteHeader({menuOpen,setMenuOpen}:Props){
 const [compact,setCompact]=useState(false);const ref=useRef<HTMLElement>(null);
 useEffect(()=>{const f=()=>setCompact(window.scrollY>28);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f);},[]);
 useEffect(()=>{if(!menuOpen)return;const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenuOpen(false)};const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!ref.current?.contains(e.target))setMenuOpen(false)};document.addEventListener('keydown',key);document.addEventListener('pointerdown',outside);return()=>{document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',outside)};},[menuOpen,setMenuOpen]);
 return <header ref={ref} className={`site-header v2-header ${compact?'is-compact':''} ${menuOpen?'menu-open':''}`}>
  <div className="v2-nav-inner"><nav className="v2-nav v2-nav-left" aria-label="Primary">{nav.slice(0,2).map(n=><a key={n.href} href={n.href}>{n.label}</a>)}</nav>
   <a className="v2-brand" href="/" aria-label="Vishn home"><img src="/vishn-mark.svg" alt="" width="28" height="28"/><span>Vishn</span></a>
   <nav className="v2-nav v2-nav-right" aria-label="Systems and policy">{nav.slice(2).map(n=><a key={n.href} href={n.href}>{n.label}</a>)}</nav>
   <button className="v2-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="v2-mobile-nav" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?'Close':'Menu'}</button>
  </div>
  {menuOpen&&<nav className="v2-mobile-nav" id="v2-mobile-nav" aria-label="Mobile navigation">{nav.map(n=><a key={n.href} href={n.href} onClick={()=>setMenuOpen(false)}>{n.label}</a>)}</nav>}
 </header>;
}