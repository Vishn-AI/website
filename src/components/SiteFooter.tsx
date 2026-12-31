const groups = [
  { title: 'Research', links: [['Research programme', '/research'], ['Intelligence', '/intelligence'], ['Safety', '/safety']] },
  { title: 'Vishn', links: [['Company', '/company'], ['Product systems', '/product'], ['Policy', '/policy']] },
  { title: 'Correspondence', links: [['Email Vishn', 'mailto:dhairytopia@gmail.com'], ['Research repository', 'https://github.com/Vishn-AI/research'], ['Engineering repository', 'https://github.com/Vishn-AI/VishnAI']] },
];
export function SiteFooter() {
  return <footer className="site-footer v2-footer"><div className="v2-footer-main">
    <div className="v2-footer-identity"><a href="/" className="v2-footer-brand"><img src="/vishn-mark.svg" alt="" width="30" height="30"/><span>Vishn</span></a><p>Private research intelligence into the foundations of intelligent systems.</p><a className="v2-email" href="mailto:dhairytopia@gmail.com">dhairytopia@gmail.com</a></div>
    {groups.map(group => <div className="v2-footer-col" key={group.title}><h2>{group.title}</h2>{group.links.map(([label, href]) => <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{label}</a>)}</div>)}
  </div><div className="v2-footer-bottom"><span>© {new Date().getFullYear()} Vishn</span><span>Research · Computation · Evidence</span><a href="/policy">Policy</a></div></footer>;
}
