import { BrandMark } from './BrandMark';
export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><a href="/" aria-label="Vishn AI home"><BrandMark size={38} dark /></a><p>Intelligence systems for business operations.</p></div>
      <div className="footer-col"><h2>Explore</h2><a href="/product">Product</a><a href="/research">Research</a><a href="/company">Company</a><a href="/contact">Contact</a></div>
      <div className="footer-col"><h2>Work</h2><a href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Sesha workbench ↗</a><a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Core intelligence ↗</a><a href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Research repository ↗</a></div>
      <div className="footer-col"><h2>Company</h2><a href="https://github.com/Vishn-AI" target="_blank" rel="noreferrer">GitHub ↗</a><a href="/contact">Contact routes</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Vishn AI</span><span>Research openly. Build carefully. Verify what changes.</span></div>
  </footer>;
}
