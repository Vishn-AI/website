import { BrandMark } from './BrandMark';
export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><a href="/" aria-label="Vishn home"><BrandMark size={58} dark /></a><p>Researching intelligence. Building systems from it.</p></div>
      <div className="footer-col"><h2>Explore</h2><a href="/product">Conrad</a><a href="/research">Research</a><a href="/company">Company</a><a href="/contact">Contact</a></div>
      <div className="footer-col"><h2>Work</h2><a href="https://sesha.pages.dev/freight-dispute.html" target="_blank" rel="noreferrer">Conrad evaluator </a><a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Vishn core </a><a href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Research repository </a></div>
      <div className="footer-col"><h2>Company</h2><a href="https://github.com/Vishn-AI" target="_blank" rel="noreferrer">GitHub </a><a href="/contact">Contact</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Vishn</span><span>Methods, implementation and evidence.</span></div>
  </footer>;
}
