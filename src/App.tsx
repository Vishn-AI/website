import { useEffect, useLayoutEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { ResearchPage, CompanyPage, ContactPage, NotFoundPage } from './pages';
import { ProductExperiencePage } from './ProductExperiencePage';
import { ResearchPaperPage } from './ResearchPaperPage';
import { ResearchArticlePage } from './ResearchArticles';
import { ResearchStudyPage } from './ResearchStudies';
import { GeneralIntelligenceProgrammePage } from './GeneralIntelligenceProgrammePage';
import { AnthropicStyleHome } from './AnthropicStyleHome';
import { PolicyPage } from './PolicyPage';

function route(path: string) {
  const clean = path.replace(/\/$/, '') || '/';
  if (clean === '/') return <AnthropicStyleHome />;
  if (clean === '/product') return <ProductExperiencePage />;
  if (clean === '/research') return <ResearchPage />;
  if (clean === '/research/general-intelligence') return <GeneralIntelligenceProgrammePage />;
  if (clean === '/research/exp-002') return <ResearchStudyPage slug="exp-002" />;
  if (clean === '/research/exp-003') return <ResearchStudyPage slug="exp-003" />;
  if (clean === '/research/exp-004') return <ResearchStudyPage slug="exp-004" />;
  if (clean === '/research/exp-006') return <ResearchStudyPage slug="exp-006" />;
  if (clean === '/research/vishn-r001') return <ResearchStudyPage slug="vishn-r001" />;
  if (clean === '/research/exp-005') return <ResearchPaperPage />;
  if (clean === '/research/comp-001') return <ResearchArticlePage slug="comp-001" />;
  if (clean === '/research/r001') return <ResearchArticlePage slug="r001" />;
  if (clean === '/research/evidence-gated-evolution') return <ResearchArticlePage slug="evidence-gated-evolution" />;
  if (clean === '/policy') return <PolicyPage />;
  if (clean === '/company') return <CompanyPage />;
  if (clean === '/contact') return <ContactPage />;
  return <NotFoundPage />;
}

type PageMetadata = { title: string; description: string; image: string; type?: string; publishedTime?: string };
const pageMetadata: Record<string, PageMetadata> = {
  '/': { title: 'Home / Vishn', description: 'Vishn is an independent research and engineering organisation studying the foundations of intelligent systems through formal questions, working systems and reproducible evaluation.', image: 'https://vishn.pages.dev/vishn-logo.webp' },
  '/product': { title: 'Product / Vishn', description: 'Explore the public evaluation workspace for investigating operational questions, analysing supplied records and producing reviewable work.', image: 'https://vishn.pages.dev/artwork/evolution-gate.svg' },
  '/research': { title: 'Research / Vishn', description: 'Foundational research into general intelligence, learning, reasoning, mathematics, cybernetics and reliable agency.', image: 'https://vishn.pages.dev/artwork/research-capability-map.svg' },
  '/research/general-intelligence': { title: 'General Intelligence Research Programme / Vishn', description: 'A research agenda for representation, reasoning, memory, learning, planning, scientific discovery and broad capability evaluation.', image: 'https://vishn.pages.dev/artwork/research-capability-map.svg' },
  '/research/exp-002': { title: 'Evidence-bound operational decisions / Vishn', description: 'A synthetic experiment on evidence-bound decisions under delayed corrections, with correctness and blocking costs reported separately.', image: 'https://vishn.pages.dev/artwork/verification-lattice.svg', type: 'article' },
  '/research/exp-003': { title: 'Bitemporal authority selection / Vishn', description: 'A six-history semantic counterexample study of valid time, transaction time and authority-ranked evidence.', image: 'https://vishn.pages.dev/artwork/research-state-dynamics.svg', type: 'article', publishedTime: '2026-12-21' },
  '/research/exp-004': { title: 'Correlated evidence and false independence / Vishn', description: 'A 100-seed synthetic study of evidence aggregation under known source-copying dependence.', image: 'https://vishn.pages.dev/artwork/research-intervention-study.svg', type: 'article', publishedTime: '2026-12-23' },
  '/research/exp-006': { title: 'Provenance-aware operational state / Vishn', description: 'A synthetic pilot and negative result for provenance-aware temporal state under operational faults.', image: 'https://vishn.pages.dev/artwork/r001-evidence-timeline.svg', type: 'article', publishedTime: '2026-12-24' },
  '/research/vishn-r001': { title: 'Verified intervention-based self-correction / Vishn', description: 'A bounded synthetic evaluation of postcondition-verified intervention learning in a finite control environment.', image: 'https://vishn.pages.dev/artwork/research-kernel-loop.svg', type: 'article', publishedTime: '2026-12-26' },
  '/research/exp-005': { title: 'The validation-to-effect gap / Vishn', description: 'A working paper on the interval between final validation and external effect in agentic operations.', image: 'https://vishn.pages.dev/artwork/validation-to-effect-gap.svg', type: 'article', publishedTime: '2026-12-28' },
  '/research/comp-001': { title: 'Compositional program induction / Vishn', description: 'A bounded experiment on identifying hidden primitive transformations and composing them on held-out programs.', image: 'https://vishn.pages.dev/artwork/comp-001-composition.svg', type: 'article', publishedTime: '2026-12-30' },
  '/research/r001': { title: 'Temporal outcome verification / Vishn', description: 'A synthetic benchmark comparing five policies for closing operations under incomplete and changing evidence.', image: 'https://vishn.pages.dev/artwork/r001-evidence-timeline.svg', type: 'article', publishedTime: '2026-12-30' },
  '/research/evidence-gated-evolution': { title: 'Evidence-gated policy evolution / Vishn', description: 'An engineering research note on bounded candidate search, holdout evaluation and authorised policy promotion.', image: 'https://vishn.pages.dev/artwork/evolution-gate.svg', type: 'article', publishedTime: '2026-12-30' },
  '/policy': { title: 'Policy / Vishn', description: 'The principles governing Vishn research, engineering, evidence, privacy, oversight and controlled execution.', image: 'https://vishn.pages.dev/vishn-logo.webp' },
  '/company': { title: 'Company / Vishn', description: 'Vishn is an independent research and engineering organisation focused on the foundations of intelligent systems.', image: 'https://vishn.pages.dev/vishn-logo.webp' },
  '/contact': { title: 'Contact / Vishn', description: 'Contact Vishn about research, reproducibility, engineering and evaluation.', image: 'https://vishn.pages.dev/vishn-logo.webp' }
};

function setMeta(attribute: 'name' | 'property', key: string, value: string) {
  const selector = 'meta[' + attribute + '="' + key + '"]';
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = value;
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
    const page = pageMetadata[clean] || { ...pageMetadata['/'], title: 'Not found / Vishn' };
    document.title = page.title;
    document.documentElement.lang = 'en';
    setMeta('name', 'description', page.description);
    setMeta('property', 'og:site_name', 'Vishn');
    setMeta('property', 'og:type', page.type || 'website');
    setMeta('property', 'og:title', page.title);
    setMeta('property', 'og:description', page.description);
    setMeta('property', 'og:image', page.image);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', page.title);
    setMeta('name', 'twitter:description', page.description);
    setMeta('name', 'twitter:image', page.image);

    const canonicalUrl = 'https://vishn.pages.dev' + (clean === '/' ? '' : clean);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let published = document.head.querySelector<HTMLMetaElement>('meta[property="article:published_time"]');
    if (page.publishedTime) {
      if (!published) {
        published = document.createElement('meta');
        published.setAttribute('property', 'article:published_time');
        document.head.appendChild(published);
      }
      published.content = page.publishedTime;
    } else if (published) {
      published.remove();
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [path]);

  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    <main id="main" tabIndex={-1}>{route(path)}</main>
    <SiteFooter />
  </div>;
}
