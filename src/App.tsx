import { useEffect, useLayoutEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { ResearchPage, CompanyPage, ContactPage, NotFoundPage } from './pages';
import { ProductExperiencePage } from './ProductExperiencePage';
import { ResearchPaperPage } from './ResearchPaperPage';
import { ResearchRecordPage } from './ResearchRecordPage';
import { AnthropicStyleHome } from './AnthropicStyleHome';
import { PolicyPage } from './PolicyPage';

function route(path: string) {
  const clean = path.replace(/\/$/, '') || '/';
  if (clean === '/') return <AnthropicStyleHome />;
  if (clean === '/product') return <ProductExperiencePage />;
  if (clean === '/research') return <ResearchPage />;
  if (clean === '/research/exp-005') return <ResearchPaperPage />;
  const researchRecord = clean.match(/^\\/research\\/(operational-state-integrity|bitemporal-evidence-projection|decision-validity-prior-art)$/);
  if (researchRecord) return <ResearchRecordPage slug={researchRecord[1]} />;
  if (clean === '/policy') return <PolicyPage />;
  if (clean === '/company') return <CompanyPage />;
  if (clean === '/contact') return <ContactPage />;
  return <NotFoundPage />;
}

export function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onPop = () => { setPath(window.location.pathname); setMenuOpen(false); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  useLayoutEffect(() => {
    const clean = path.replace(/\/$/, '') || '/';
    const titles: Record<string, string> = {
      '/': 'Home / Vishn',
      '/product': 'Product / Vishn',
      '/research': 'Research / Vishn',
      '/research/exp-005': 'The validation-to-effect gap / Vishn',
      '/research/operational-state-integrity': 'Operational state integrity / Vishn',
      '/research/bitemporal-evidence-projection': 'Bitemporal evidence projection / Vishn',
      '/research/decision-validity-prior-art': 'Decision validity prior-art review / Vishn',
      '/policy': 'Policy / Vishn',
      '/company': 'Company / Vishn',
      '/contact': 'Contact / Vishn',
    };
    const descriptions: Record<string, string> = {
      '/': 'Vishn is an independent research and engineering company studying the foundations of intelligent systems.',
      '/product': 'A workspace for investigating business operations, examining evidence and producing reviewable work.',
      '/research': 'Research at Vishn on representation, memory, reasoning, decision validity and reliable execution.',
      '/research/exp-005': 'A working paper on the interval between validation and external effect in agentic operations.',
      '/research/operational-state-integrity': 'A research proposal on provenance, temporal validity and state integrity in operational systems.',
      '/research/bitemporal-evidence-projection': 'A semantic study of transaction time, valid time and temporal evidence projection.',
      '/research/decision-validity-prior-art': 'A targeted review of prior work on decision validity, transaction control and time-of-check/time-of-use races.',
      '/policy': 'The principles governing Vishn research, engineering, evidence, privacy, oversight and controlled execution.',
      '/company': 'Vishn is an independent research and engineering company focused on the foundations of intelligent systems.',
      '/contact': 'Contact Vishn about research, reproducibility, engineering and evaluation.'
    };
    document.title = titles[clean] || 'Vishn';
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', descriptions[clean] || descriptions['/']);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [path]);
  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    <main id="main" tabIndex={-1}>{route(path)}</main>
    <SiteFooter />
  </div>;
}
