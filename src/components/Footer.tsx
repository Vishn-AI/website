import { useState } from 'react';
import { Link } from '../router';
import { BrandMark } from './BrandMark';
import { ChevronDown } from './Icons';
import { FOOTER_GROUPS, GITHUB_ORG, RESEARCH_REPO, SESHA_LIVE } from '../data/site';

export function Footer() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top-grid">
          <div className="footer-brand-col">
            <Link to="/" aria-label="Vishn AI home" className="footer-brand-link">
              <BrandMark size={40} dark />
            </Link>
          </div>
          <div className="footer-acc-col">
            {FOOTER_GROUPS.map((g) => {
              const isOpen = open === g.label;
              return (
                <div key={g.label} className="footer-acc-item">
                  <h3 className="footer-acc-heading">
                    <button
                      type="button"
                      className="footer-acc-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : g.label)}
                    >
                      <span>{g.label}</span>
                      <ChevronDown size={15} className={isOpen ? 'chevron-up' : ''} />
                    </button>
                  </h3>
                  {isOpen && (
                    <ul className="footer-links-list">
                      {g.links.map((l) => (
                        <li key={l.label + l.to}>
                          <Link to={l.to} className="footer-sub-link">{l.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="footer-bottom-grid">
          <div className="footer-col-copy">
            <p className="footer-copy">© 2026 Vishn</p>
            <div className="footer-external-links">
              <a href={GITHUB_ORG} target="_blank" rel="noopener noreferrer" className="footer-muted-link">GitHub ↗</a>
              <a href={RESEARCH_REPO} target="_blank" rel="noopener noreferrer" className="footer-muted-link">Research ↗</a>
            </div>
          </div>
          <div className="footer-col-mission">
            <p className="footer-mini-title">Our purpose</p>
            <p className="footer-muted-text">
              Vishn researches and builds intelligence systems for business operations — executing bounded work, checking evidence and reporting only what has been verified.
            </p>
          </div>
          <div className="footer-col-links">
            <p className="footer-mini-title">Access</p>
            <ul className="footer-direct-list">
              <li><a href={SESHA_LIVE} target="_blank" rel="noopener noreferrer" className="footer-muted-link">Sesha workbench ↗</a></li>
              <li><Link to="/contact" className="footer-light-link">Contact Vishn</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
