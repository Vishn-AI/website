import { useEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage, ProductPage, ResearchPage, CompanyPage, ContactPage, NotFoundPage } from './pages';

function route(path: string) {
  const clean = path.replace(/\/$/, '') || '/';
  if (clean === '/') return <HomePage />;
  if (clean === '/product') return <ProductPage />;
  if (clean === '/research') return <ResearchPage />;
  if (clean === '/intelligence') return <ResearchPage />;
  if (clean === '/perspectives') return <CompanyPage />;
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
      '/': 'Vishn — AI research and engineering',
      '/product': 'Sesha — Business operations intelligence | Vishn',
      '/research': 'Research — Vishn',
      '/intelligence': 'Intelligence — Vishn',
      '/perspectives': 'Perspectives — Vishn',
      '/company': 'About Vishn',
      '/contact': 'Contact Vishn',
    };
    document.title = titles[path.replace(/\/$/, '') || '/'] || 'Vishn AI';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [path]);
  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    <main id="main" tabIndex={-1}>{route(path)}</main>
    <SiteFooter />
  </div>;
}
