import { useEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage, ProductPage, ResearchPage, CompanyPage, ContactPage, NotFoundPage } from './pages';
import { AnthropicStyleHome } from './AnthropicStyleHome';

function route(path: string) {
  const clean = path.replace(/\/$/, '') || '/';
  if (clean === '/') return <AnthropicStyleHome />;
  if (clean === '/product') return <ProductPage />;
  if (clean === '/research') return <ResearchPage />;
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
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Vishn — Independent intelligence research',
      '/product': 'Vishn Operations — Vishn',
      '/research': 'Research — Vishn',
      '/company': 'Company — Vishn',
      '/contact': 'Contact — Vishn',
    };
    document.title = titles[path.replace(/\/$/, '') || '/'] || 'Vishn';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [path]);
  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    <main id="main" tabIndex={-1}>{route(path)}</main>
    <SiteFooter />
  </div>;
}
