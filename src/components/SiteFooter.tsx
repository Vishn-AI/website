const groups=[
 {title:'Research',links:[{label:'Research overview',href:'/research'},{label:'General intelligence programme',href:'/research/general-intelligence'},{label:'Papers and experiments',href:'/research#recent-work'},{label:'Open conjectures',href:'/conjectures'}]},
 {title:'Systems',links:[{label:'Applied systems',href:'/product'},{label:'Research infrastructure',href:'/research#infrastructure'}]},
 {title:'Principles',links:[{label:'Research policy',href:'/policy'},{label:'Research repository',href:'https://github.com/Vishn-AI/research'},{label:'Core engineering',href:'https://github.com/Vishn-AI/VishnAI'}]},
];
export function SiteFooter(){
 return <footer className="site-footer vh-footer finish-footer">
  <div className="vh-footer-main">
   <div className="vh-footer-brand">
    <a className="vh-footer-lockup" href="/" aria-label="Vishn home"><img src="/vishn-mark.svg" alt="" width="46" height="46"/><span>Vishn</span></a>
    <p>Independent research and engineering on questions of learning, generalisation and reliable agency.</p>
    <a className="vh-footer-email" href="mailto:dhairytopia@gmail.com">dhairytopia@gmail.com</a>
   </div>
   {groups.map(g=><div className="vh-footer-col" key={g.title}><h2>{g.title}</h2>{g.links.map(l=><a key={l.label} href={l.href} target={l.href.startsWith('http')?'_blank':undefined} rel={l.href.startsWith('http')?'noreferrer':undefined}>{l.label}</a>)}</div>)}
  </div>
  <div className="vh-footer-bottom"><span>© {new Date().getFullYear()} Vishn</span><span>Research · Computation · Evidence</span><a href="/policy">Policy</a></div>
 </footer>;
}
