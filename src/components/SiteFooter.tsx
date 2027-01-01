const groups = [
  { title: 'Research', links: [['Research programme', '/research'], ['Decision validity', '/research/exp-005'], ['Evidence under revision', '/research/exp-002'], ['Correlated evidence', '/research/exp-004']] },
  { title: 'Standards', links: [['Systems', '/systems'], ['Research policy', '/policy'], ['Open questions', '/conjectures']] },
  { title: 'Vishn', links: [['About the research', '/company'], ['Contact', '/contact'], ['Research repository', 'https://github.com/Vishn-AI/VishnAI']] }
];
export function SiteFooter() {
  return <footer className="vishn-footer">
    <div className="vishn-footer-main">
      <div className="vishn-footer-identity">
        <a href="/" className="vishn-footer-brand"><img src="/vishn-mark.svg" alt="" width="38" height="38"/><span>Vishn</span></a>
        <p>Research into the mechanisms that make intelligence possible—and dependable.</p>
        <a className="vishn-footer-contact" href="https://github.com/Vishn-AI/VishnAI/issues">Research correspondence <span aria-hidden="true">↗</span></a>
      </div>
      <div className="vishn-footer-groups">
        {groups.map(group => <nav key={group.title} aria-label={group.title}>
          <h2>{group.title}</h2>
          {group.links.map(([label, href]) => <a key={href} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{label}</a>)}
        </nav>)}
      </div>
    </div>
    <div className="vishn-footer-principle">
      <div><span>THE STANDARD</span><p>Ask precisely. Build carefully. Test independently. Say only what the evidence supports.</p></div>
      <span className="vishn-footer-mark">|v⟩</span>
    </div>
    <div className="vishn-footer-bottom"><span>© {new Date().getFullYear()} Vishn</span><span>Mathematics · Computation · Intelligence</span><a href="/policy">Research standard ↗</a></div>
  </footer>;
}
