import { BrandMark } from './BrandMark';

const groups = [
  { title: 'Research', links: [{ label: 'Research programme', href: '/research' }, { label: 'Experiments', href: '/research' }, { label: 'Methods & evaluation', href: '/research' }] },
  { title: 'Systems', links: [{ label: 'Vishn Operations', href: '/product' }, { label: 'Current capabilities', href: '/product' }, { label: 'Product boundaries', href: '/product' }] },
  { title: 'Vishn', links: [{ label: 'Company', href: '/company' }, { label: 'Contact', href: '/contact' }, { label: 'GitHub', href: 'https://github.com/Vishn-AI' }] },
  { title: 'Open work', links: [{ label: 'Core intelligence ↗', href: 'https://github.com/Vishn-AI/VishnAI' }, { label: 'Research repository ↗', href: 'https://github.com/Vishn-AI/research' }, { label: 'Website source ↗', href: 'https://github.com/Vishn-AI/website' }] },
];

export function SiteFooter() {
  return <footer className="site-footer ar-footer">
    <div className="ar-footer-main">
      <div className="ar-footer-brand"><a href="/" aria-label="Vishn home"><BrandMark size={46}/></a><p>Independent research and engineering into the foundations of intelligent systems.</p><span>RESEARCH · ENGINEERING · EVIDENCE</span></div>
      {groups.map(group => <div className="ar-footer-col" key={group.title}><h2>{group.title}</h2>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
    </div>
    <div className="ar-footer-bottom"><span>© {new Date().getFullYear()} Vishn</span><span>Built with care. Evaluated with evidence.</span><a href="/contact">Get in touch ↗</a></div>
  </footer>;
}
