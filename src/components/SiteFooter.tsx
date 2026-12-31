const groups=[
 {title:'Explore',links:[['Research','/research'],['Systems','/systems'],['Company','/company'],['Policy','/policy']]},
 {title:'Research records',links:[['Research repository','https://github.com/Vishn-AI/research'],['Engineering repository','https://github.com/Vishn-AI/VishnAI']]},
 {title:'Contact',links:[['dhairytopia@gmail.com','mailto:dhairytopia@gmail.com']]}
];
export function SiteFooter(){return <footer className="site-footer v2-footer"><div className="v2-footer-main">
 <div className="v2-footer-identity"><a href="/" className="v2-footer-brand"><img src="/vishn-mark.svg" alt="" width="34" height="34"/><span>Vishn</span></a>
 <p>Independent research and engineering into the foundations of intelligent systems.</p><a className="v2-email" href="mailto:dhairytopia@gmail.com">dhairytopia@gmail.com</a></div>
 {groups.map(g=><div className="v2-footer-col" key={g.title}><h2>{g.title}</h2>{g.links.map(([label,href])=><a key={label} href={href} target={href.startsWith('http')?'_blank':undefined} rel={href.startsWith('http')?'noreferrer':undefined}>{label}</a>)}</div>)}
 </div><div className="v2-footer-bottom"><span>© {new Date().getFullYear()} Vishn</span><span>Research · Computation · Evidence</span><a href="/policy">Policy</a></div></footer>}
