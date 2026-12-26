import { BrandMark } from './BrandMark';
import { Link } from '../router';

export function SiteFooter() {
  return <footer className="site-footer on-dark">
    <div className="wrap footer-main">
      <div className="footer-brand">
        <Link to="/" aria-label="Vishn home"><BrandMark size={40} /></Link>
        <p>Research on intelligent systems, held to the standard of evidence.</p>
      </div>
      <div className="footer-col">
        <h2>Institution</h2>
        <Link to="/research">Research</Link>
        <Link to="/research#library">Experiment library</Link>
        <Link to="/company">Company</Link>
        <Link to="/company#principles">Principles</Link>
      </div>
      <div className="footer-col">
        <h2>Applied</h2>
        <Link to="/product">Vishn Operations</Link>
        <Link to="/product#workbench">Receivables workbench</Link>
        <Link to="/contact">Evaluation enquiries</Link>
      </div>
      <div className="footer-col">
        <h2>Source</h2>
        <a href="https://github.com/Vishn-AI" target="_blank" rel="noopener noreferrer">GitHub organisation</a>
        <a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noopener noreferrer">Core implementation</a>
        <a href="https://github.com/Vishn-AI/website" target="_blank" rel="noopener noreferrer">Website source</a>
      </div>
    </div>
    <div className="wrap footer-bottom">
      <span>© {new Date().getFullYear()} Vishn</span>
      <span>Results are reported with their limitations.</span>
    </div>
  </footer>;
}
