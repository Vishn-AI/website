import { useEffect } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage, ProductPage, ResearchPage, CompanyPage, ContactPage, NotFoundPage } from './pages';
import { scrollToHash, useRoute } from './router';
import { useRevealOnRoute } from './hooks/useScrollProgress';

const pages: Record<string, { el: () => React.ReactElement; title: string }> = {
  '/': { el: HomePage, title: 'Vishn — Intelligence, held to evidence' },
  '/product': { el: ProductPage, title: 'Vishn Operations — Vishn' },
  '/operations': { el: ProductPage, title: 'Vishn Operations — Vishn' },
  '/research': { el: ResearchPage, title: 'Research — Vishn' },
  '/company': { el: CompanyPage, title: 'Company — Vishn' },
  '/contact': { el: ContactPage, title: 'Contact — Vishn' },
};

export function App() {
  const { pathname, hash } = useRoute();
  const page = pages[pathname];
  const Page = page?.el ?? NotFoundPage;
  useRevealOnRoute(pathname);

  useEffect(() => {
    document.title = page?.title ?? 'Not found — Vishn';
    if (hash) requestAnimationFrame(() => scrollToHash(hash));
    else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" tabIndex={-1} key={pathname}><Page /></main>
    <SiteFooter />
  </div>;
}
