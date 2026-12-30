const groups=[
 {title:'Research',links:[{label:'Research programmes',href:'/research'},{label:'General intelligence',href:'/research/general-intelligence'},{label:'Publications & experiments',href:'/research#publications'},{label:'Evaluation standard',href:'/research#evaluation'}]},
 {title:'Systems',links:[{label:'Applied systems',href:'/product'},{label:'Research infrastructure',href:'/research#infrastructure'}]},
 {title:'Organisation',links:[{label:'About Vishn',href:'/company'},{label:'Research policy',href:'/policy'},{label:'Contact',href:'/contact'}]},
 {title:'Open work',links:[{label:'Research repository',href:'https://github.com/Vishn-AI/research'},{label:'Core engineering',href:'https://github.com/Vishn-AI/VishnAI'}]},
];
export function SiteFooter(){
 return <footer className="site-footer vh-footer finish-footer">
  <div className="vh-footer-main">
   <div className="vh-footer-brand"><a className="vh-footer-lockup" href="/" aria-label="Vishn home"><img src="/vishn-mark.svg" alt="" width="46" height="46"/><span>Vishn</span></a><p>Independent research into the foundations of intelligent systems.</p><div className="vh-footer-social" aria-label="Open research links"><a href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer" aria-label="Research repository" title="Research repository"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.06 1.14a10.6 10.6 0 0 1 5.57 0c2.12-1.44 3.06-1.14 3.06-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.22-5.08 5.5.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg></a></div></div>
   {groups.map(g=><div className="vh-footer-col" key={g.title}><h2>{g.title}</h2>{g.links.map(l=><a key={l.label} href={l.href}>{l.label}</a>)}</div>)}
  </div>
  <div className="vh-footer-bottom"><span>© {new Date().getFullYear()} Vishn</span><span>Research · Mathematics · Engineering</span><a href="https://github.com/Vishn-AI/research">Public research record ↗</a></div>
 </footer>;
}
