import { useEffect, useLayoutEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { ResearchPage, NotFoundPage } from './pages';
import { CompanyPage, IntelligencePage, SafetyPage, ProductPage } from './PublicPages';
import { ResearchPaperPage } from './ResearchPaperPage';
import { ResearchArticlePage } from './ResearchArticles';
import { ResearchStudyPage } from './ResearchStudies';
import { GeneralIntelligenceProgrammePage } from './GeneralIntelligenceProgrammePage';
import { AnthropicStyleHome } from './AnthropicStyleHome';
import { PolicyPage } from './PolicyPage';
import { ConjecturesPage } from './ConjecturesPage';
import { ResearchInfrastructurePage } from './ResearchInfrastructurePages';

function route(path: string) {
  const clean = path.replace(/\/$/, '') || '/';
  if (clean === '/') return <AnthropicStyleHome />;
  if (clean === '/product') return <ProductPage />;
  if (clean === '/systems' || clean === '/intelligence') return <IntelligencePage />;
  if (clean === '/safety') return <SafetyPage />;
  if (clean === '/research') return <ResearchPage />;
  if (clean === '/research/general-intelligence') return <GeneralIntelligenceProgrammePage />;
  if (clean === '/research/exp-002') return <ResearchStudyPage slug="exp-002" />;
  if (clean === '/research/exp-003') return <ResearchStudyPage slug="exp-003" />;
  if (clean === '/research/exp-004') return <ResearchStudyPage slug="exp-004" />;
  if (clean === '/research/exp-006') return <ResearchStudyPage slug="exp-006" />;
  if (clean === '/research/vishn-r001') return <ResearchStudyPage slug="vishn-r001" />;
  if (clean === '/research/exp-005') return <ResearchPaperPage />;
  if (clean === '/research/comp-001') return <ResearchArticlePage slug="comp-001" />;
  if (clean === '/research/genesis-001') return <ResearchInfrastructurePage slug="genesis-001" />;
  if (clean === '/research/vsk-001') return <ResearchInfrastructurePage slug="vsk-001" />;
  if (clean === '/research/ced-001') return <ResearchInfrastructurePage slug="ced-001" />;
  if (clean === '/research/r001') return <ResearchPage />;
  if (clean === '/research/evidence-gated-evolution') return <ResearchArticlePage slug="evidence-gated-evolution" />;
  if (clean === '/policy') return <PolicyPage />;
  if (clean === '/conjectures') return <ConjecturesPage />;
  if (clean === '/company') return <CompanyPage />;
  return <NotFoundPage />;
}
type PageMetadata = { title: string; description: string; image: string; type?: string; publishedTime?: string };
const pageMetadata: Record<string, PageMetadata> = {
  '/': { title: 'Home / Vishn', description: 'Vishn is a private research intelligence investigating the foundations of intelligent systems.', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Sphaera_Mundi_MET_DP108936.jpg/1280px-Sphaera_Mundi_MET_DP108936.jpg' },
  '/product': { title: 'Product / Vishn', description: 'Commercial products are distinct from Vishn’s private research intelligence.', image: 'https://vishn.pages.dev/artwork/research-kernel-loop.svg' },
  '/systems': { title: 'Intelligence / Vishn', description: 'The current engineering foundation and its documented capability boundaries.', image: 'https://vishn.pages.dev/artwork/research-kernel-loop.svg' },
  '/intelligence': { title: 'Intelligence / Vishn', description: 'The current engineering foundation and its documented capability boundaries.', image: 'https://vishn.pages.dev/artwork/research-kernel-loop.svg' },
  '/safety': { title: 'Safety / Vishn', description: 'Intrinsic safety as an open research direction and foundational engineering commitment.', image: 'https://vishn.pages.dev/artwork/verification-lattice.svg' },
  '/research': { title: 'Research / Vishn', description: 'Research into representation, reasoning, memory, learning, planning, control and evaluation.', image: 'https://digital.sciencehistory.org/downloads/deriv/jc0ejbh/download_medium' },
  '/company': { title: 'Company / Vishn', description: 'Vishn is a private research intelligence focused on the foundations of intelligent systems.', image: 'https://vishn.pages.dev/artwork/vishn-institution-field.svg' },
  '/policy': { title: 'Policy / Vishn', description: 'Research integrity, safety, privacy, evaluation and controlled execution standards.', image: 'https://vishn.pages.dev/vishn-logo.webp' },
};
function setMeta(attribute: 'name' | 'property', key: string, value: string) {
  const selector = 'meta[' + attribute + '="' + key + '"]';
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) { element = document.createElement('meta'); element.setAttribute(attribute, key); document.head.appendChild(element); }
  element.content = value;
}
export function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onPop = () => { setPath(window.location.pathname); setMenuOpen(false); };
    window.addEventListener('popstate', onPop); return () => window.removeEventListener('popstate', onPop);
  }, []);
  useLayoutEffect(() => {
    const clean = path.replace(/\/$/, '') || '/';
    const page = pageMetadata[clean] || { ...pageMetadata['/'], title: 'Not found / Vishn' };
    document.title = page.title; document.documentElement.lang = 'en';
    setMeta('name', 'description', page.description); setMeta('property', 'og:site_name', 'Vishn');
    setMeta('property', 'og:type', page.type || 'website'); setMeta('property', 'og:title', page.title);
    setMeta('property', 'og:description', page.description); setMeta('property', 'og:image', page.image);
    setMeta('name', 'twitter:card', 'summary_large_image'); setMeta('name', 'twitter:title', page.title);
    setMeta('name', 'twitter:description', page.description); setMeta('name', 'twitter:image', page.image);
    const canonicalPath = clean.startsWith('/research/') ? clean + '/' : clean;
    const canonicalUrl = 'https://vishn.pages.dev' + (canonicalPath === '/' ? '' : canonicalPath);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = canonicalUrl;
    let published = document.head.querySelector<HTMLMetaElement>('meta[property="article:published_time"]');
    if (page.publishedTime) { if (!published) { published = document.createElement('meta'); published.setAttribute('property', 'article:published_time'); document.head.appendChild(published); } published.content = page.publishedTime; }
    else if (published) published.remove();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [path]);
  return <div className="site-shell"><a className="skip-link" href="#main">Skip to content</a><SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen}/><main id="main" tabIndex={-1}>{route(path)}</main><SiteFooter/></div>;
}
