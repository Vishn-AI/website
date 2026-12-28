import { useEffect, useLayoutEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { ProductPage, ResearchPage, CompanyPage, ContactPage, NotFoundPage } from './pages';
import { AnthropicStyleHome } from './AnthropicStyleHome';
import { PolicyPage } from './PolicyPage';

function route(path: string) {
  const clean = path.replace(/\/$/, '') || '/';
  if (clean === '/') return <AnthropicStyleHome />;
  if (clean === '/product') return <ProductPage />;
  if (clean === '/research') return <ResearchPage />;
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
      '/product': 'Systems / Vishn',
      '/research': 'Research / Vishn',
      '/policy': 'Policy / Vishn',
      '/company': 'Company / Vishn',
      '/contact': 'Contact / Vishn',
    };
    const descriptions: Record<string, string> = {
      '/': 'Vishn is an independent research and engineering company studying the foundations of intelligent systems.',
      '/product': 'VIDH is a bounded workspace for investigating business operations, assessing supplied records and preparing reviewable work.',
      '/research': 'Research at Vishn on representation, memory, reasoning, decision validity and reliable execution.',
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
