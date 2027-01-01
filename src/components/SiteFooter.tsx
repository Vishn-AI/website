const contacts = [
  { label: 'GitHub', href: 'https://github.com/Vishn-AI/VishnAI', icon: <path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.06 1.14a10.6 10.6 0 0 0 5.57 0c2.12-1.44 3.06-1.14 3.06-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.22-5.08 5.5.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /> },
  { label: 'Discord', href: 'https://discord.gg/g2ZrucgvT', icon: <path fill="currentColor" d="M19.7 5.1A18 18 0 0 0 15.3 3.7l-.55 1.12a16.7 16.7 0 0 0-5.5 0L8.7 3.7a18 18 0 0 0-4.4 1.4C1.5 9.2.75 13.2 1.12 17.15a18 18 0 0 0 5.4 2.72l1.16-1.9c-.64-.24-1.25-.55-1.82-.91l.45-.35c3.5 1.63 7.3 1.63 10.75 0l.46.35c-.58.36-1.19.67-1.83.91l1.16 1.9a18 18 0 0 0 5.4-2.72c.44-4.58-.75-8.54-2.55-12.05ZM8.7 14.9c-1.05 0-1.9-.96-1.9-2.14s.83-2.14 1.9-2.14 1.92.97 1.9 2.14c0 1.18-.84 2.14-1.9 2.14Zm6.6 0c-1.05 0-1.9-.96-1.9-2.14s.83-2.14 1.9-2.14 1.92.97 1.9 2.14c0 1.18-.84 2.14-1.9 2.14Z" /> },
  { label: 'Email', href: 'mailto:dhairytopia@gmail.com', icon: <path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7" /> }
];

const groups = [
  { title: 'Research', links: [['Research overview', '/research'], ['Decision validity', '/research/exp-005'], ['Delayed corrections', '/research/exp-002'], ['Correlated evidence', '/research/exp-004']] },
  { title: 'Policy', links: [['Public standard', '/policy'], ['Open conjectures', '/conjectures']] },
  { title: 'Company', links: [['About Vishn', '/company'], ['Contact', 'mailto:dhairytopia@gmail.com']] },
  { title: 'Systems', links: [['Engineering', '/systems'], ['GitHub', 'https://github.com/Vishn-AI/VishnAI']] }
];

export function SiteFooter() {
  return (
    <footer className="site-footer ah-footer vh-reference-footer">
      <div className="vh-footer-main">
        <div className="vh-footer-identity">
          <a href="/" className="vh-footer-brand" aria-label="Vishn home">
            <img src="/vishn-mark.svg" alt="" width="34" height="34" />
            <span>Vishn</span>
          </a>
          <p>An independent effort to understand how intelligent systems represent, learn, reason and act.</p>
          <div className="vh-footer-social" aria-label="Contact Vishn">
            {contacts.map(({ label, href, icon }) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} aria-label={label} title={label}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
              </a>
            ))}
          </div>
        </div>
        <div className="vh-footer-link-grid">
          {groups.map(group => (
            <nav className="vh-footer-group" key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              {group.links.map(([label, href]) => <a key={href} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{label}</a>)}
            </nav>
          ))}
        </div>
      </div>
      <div className="vh-footer-purpose">
        <div><span>THE WORK</span><p>We study the mechanisms behind intelligent behaviour, build systems that can be examined and report what the evidence supports.</p></div>
        <a href="/research">Explore the research <span aria-hidden="true">↗</span></a>
      </div>
      <div className="vh-footer-bottom">
        <span>© {new Date().getFullYear()} Vishn</span>
        <span>Research · Mathematics · Computation</span>
      </div>
    </footer>
  );
}
