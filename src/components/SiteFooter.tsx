const groups = [
  { title: 'Research', links: [['Research overview', '/research'], ['General intelligence', '/research/general-intelligence'], ['Decision validity', '/research/exp-005'], ['Open conjectures', '/conjectures']] },
  { title: 'Principles', links: [['Research standard', '/policy'], ['Systems', '/systems'], ['Technical records', '/research']] },
  { title: 'Vishn', links: [['About', '/company'], ['Contact', '/contact'], ['GitHub', 'https://github.com/Vishn-AI/VishnAI']] },
];
export function SiteFooter() {
  return <footer className="site-footer anth-footer">
    <div className="anth-footer-top">
      <div className="anth-footer-identity">
        <a href="/" className="anth-footer-brand"><img src="/vishn-mark.svg" alt="" width="38" height="38"/><span>Vishn</span></a>
        <p>Independent research into the mechanisms behind intelligent behaviour.</p>
        <a className="anth-footer-contact" href="mailto:dhairytopia@gmail.com">Get in touch <span aria-hidden="true">↗</span></a>
      </div>
      <div className="anth-footer-links">{groups.map(group => <nav key={group.title} aria-label={group.title}><h2>{group.title}</h2>{group.links.map(([label,href]) => <a key={href} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{label}</a>)}</nav>)}</div>
    </div>
    <div className="anth-footer-mission"><div><span>OUR PURPOSE</span><p>To understand how systems represent, learn, reason and act—and to make progress inspectable.</p></div><span className="anth-footer-mark">|v⟩</span></div>
    <div className="anth-footer-bottom"><span>© {new Date().getFullYear()} Vishn</span><span>Research · Mathematics · Computation</span><a href="/policy">Research standard ↗</a></div>
  </footer>;
}
