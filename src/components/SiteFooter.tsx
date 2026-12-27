const groups = [
  { title: 'Research', links: [{ label: 'Research programme', href: '/research' }, { label: 'Methods & evaluation', href: '/research#methods' }] },
  { title: 'Systems', links: [{ label: 'VIDH', href: '/product' }, { label: 'Current capabilities', href: '/product#capabilities' }] },
  { title: 'Company', links: [{ label: 'About Vishn', href: '/company' }, { label: 'Contact', href: '/contact' }] },
  { title: 'Open work', links: [{ label: 'Core repository', href: 'https://github.com/Vishn-AI/VishnAI' }, { label: 'Website source', href: 'https://github.com/Vishn-AI/website' }] },
];

export function SiteFooter() {
  return <footer className="site-footer vh-footer">
    <div className="vh-footer-main">
      <div className="vh-footer-brand">
        <a className="vh-footer-wordmark" href="/" aria-label="Vishn AI home">
          <img src="/vishn-logo.webp" alt="Vishn AI" width="48" height="48" />
        </a>
        <p>Independent research and engineering into computational intelligence.</p>
      </div>
      {groups.map(group => <div className="vh-footer-col" key={group.title}><h2>{group.title}</h2>{group.links.map(link => <a key={link.label} href={link.href}>{link.label} {link.href.startsWith('http') ? '↗' : ''}</a>)}</div>)}
    </div>
    <div className="vh-footer-bottom"><span>© {new Date().getFullYear()} Vishn AI</span><span>Research · Engineering · Evidence</span><a href="/contact">Contact ↗</a></div>
  </footer>;
}
