const groups = [
  { title: 'Research', links: [{ label: 'Research programme', href: '/research' }, { label: 'Evaluation standards', href: '/research#evaluation' }] },
  { title: 'Systems', links: [{ label: 'VIDH', href: '/product' }, { label: 'Current capabilities', href: '/product#capabilities' }] },
  { title: 'Company', links: [{ label: 'About Vishn', href: '/company' }, { label: 'Policy', href: '/policy' }, { label: 'Contact', href: '/contact' }] },
  { title: 'Open work', links: [{ label: 'Core repository', href: 'https://github.com/Vishn-AI/VishnAI' }, { label: 'Research repository', href: 'https://github.com/Vishn-AI/research' }] },
];

export function SiteFooter() {
  return <footer className="site-footer vh-footer">
    <div className="vh-footer-main">
      <div className="vh-footer-brand">
        <a className="vh-footer-lockup" href="/" aria-label="Vishn home"><img src="/vishn-mark.svg" alt="Vishn" width="46" height="46"/></a>
        <p>Independent research and engineering into intelligent systems.</p>
      </div>
      {groups.map(group => <div className="vh-footer-col" key={group.title}><h2>{group.title}</h2>{group.links.map(link => <a key={link.label} href={link.href}>{link.label} {link.href.startsWith('http') ? '↗' : ''}</a>)}</div>)}
    </div>
    <div className="vh-footer-bottom"><span>© {new Date().getFullYear()} Vishn</span><span>Research · Engineering · Evidence</span><a href="/contact">Contact</a></div>
  </footer>;
}
