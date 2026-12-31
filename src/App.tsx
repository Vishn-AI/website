import { useEffect, useLayoutEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { ResearchPage, ContactPage, NotFoundPage } from './pages';
import { CompanyPage } from './CompanyPage';
import { SystemsPage } from './SystemsPage';
import { ProductExperiencePage } from './ProductExperiencePage';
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
  if (clean === '/product' || clean === '/systems') return <SystemsPage />;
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
  if (clean === '/contact') return <ContactPage />;
  return <NotFoundPage />;
}

type PageMetadata = { title: string; description: string; image: string; type?: string; publishedTime?: string };
const pageMetadata: Record<string, PageMetadata> = {
  '/': { title: 'Home / Vishn', description: 'Vishn is an independent research and engineering effort pursuing the mathematical and computational foundations of intelligent systems, from representation and learning to memory, reasoning and action.', image: 'https://vishn.pages.dev/artwork/intelligence-state-space.svg' },
  '/product': { title: 'Systems / Vishn', description: 'The current intelligence foundation: persistent runtime, bounded research execution, evidence records and a learning system under repair.', image: 'https://vishn.pages.dev/artwork/research-kernel-loop.svg' },
  '/systems': { title: 'Systems / Vishn', description: 'The current intelligence foundation: persistent runtime, bounded research execution, evidence records and a learning system under repair.', image: 'https://vishn.pages.dev/artwork/research-kernel-loop.svg' },
  '/research': { title: 'Research / Vishn', description: 'Research into how intelligent systems might represent the world, acquire capabilities, preserve and revise knowledge, reason under uncertainty and act reliably.', image: 'https://vishn.pages.dev/artwork/vishn-research-plate.svg' },
  '/research/general-intelligence': { title: 'General intelligence / Vishn', description: 'A research agenda for representation, reasoning, memory, learning, planning, scientific discovery and broad capability evaluation.', image: 'https://vishn.pages.dev/artwork/research-capability-map.svg' },
  '/research/r001': { title: 'Research / Vishn', description: 'Research into representation, reasoning, memory, learning, planning, control and the evaluation of intelligent systems.', image: 'https://vishn.pages.dev/artwork/vishn-research-plate.svg' },
  '/research/exp-002': { title: 'EXP-002 / Vishn', description: 'A synthetic experiment on evidence-bound decisions under delayed corrections, with correctness and blocking costs reported separately.', image: 'https://vishn.pages.dev/artwork/verification-lattice.svg', type: 'article' },
  '/research/exp-003': { title: 'EXP-003 / Vishn', description: 'A six-history semantic counterexample study of valid time, transaction time and authority-ranked evidence.', image: 'https://vishn.pages.dev/artwork/research-state-dynamics.svg', type: 'article', publishedTime: '2026-12-21' },
  '/research/exp-004': { title: 'EXP-004 / Vishn', description: 'A 100-seed synthetic study of evidence aggregation under known source-copying dependence.', image: 'https://vishn.pages.dev/artwork/research-intervention-study.svg', type: 'article', publishedTime: '2026-12-23' },
  '/research/exp-006': { title: 'EXP-006 / Vishn', description: 'A synthetic pilot and negative result for provenance-aware temporal state under operational faults.', image: 'https://vishn.pages.dev/artwork/r001-evidence-timeline.svg', type: 'article', publishedTime: '2026-12-24' },
  '/research/vishn-r001': { title: 'VISHN-R001 / Vishn', description: 'A bounded synthetic evaluation of postcondition-verified intervention learning in a finite control environment.', image: 'https://vishn.pages.dev/artwork/research-kernel-loop.svg', type: 'article', publishedTime: '2026-12-26' },
  '/research/exp-005': { title: 'EXP-005 / Vishn', description: 'A formal working paper on decision validity, conditional commit and the validation-to-effect gap in delegated agent actions.', image: 'https://vishn.pages.dev/artwork/validity-contract.svg', type: 'article', publishedTime: '2026-12-30' },
  '/research/genesis-001': { title: 'GENESIS-001 / Vishn', description: 'A technical record of the evidence-gated experiment runtime and its current limits.', image: 'https://vishn.pages.dev/artwork/research-kernel-loop.svg', type: 'article', publishedTime: '2026-12-24' },
  '/research/vsk-001': { title: 'VSK-001 / Vishn', description: 'A technical record of the bounded task-execution kernel and its current limits.', image: 'https://vishn.pages.dev/artwork/research-kernel-loop.svg', type: 'article', publishedTime: '2026-12-24' },
  '/research/ced-001': { title: 'CED-001 / Vishn', description: 'A technical record of a finite declarative formalism for typed entities, state, guarded transitions and invariants.', image: 'https://vishn.pages.dev/artwork/compositional-operators.svg', type: 'article', publishedTime: '2026-12-24' },
  '/research/comp-001': { title: 'COMP-001 / Vishn', description: 'A bounded experiment on identifying hidden primitive transformations and composing them on held-out programs.', image: 'https://vishn.pages.dev/artwork/comp-001-composition.svg', type: 'article', publishedTime: '2026-12-30' },
  '/research/evidence-gated-evolution': { title: 'Evidence-gated evolution / Vishn', description: 'An engineering research note on bounded candidate search, holdout evaluation and authorised policy promotion.', image: 'https://vishn.pages.dev/artwork/evolution-gate.svg', type: 'article', publishedTime: '2026-12-30' },
  '/policy': { title: 'Policy / Vishn', description: 'The standards Vishn intends its research, engineering, public claims, data practices and controlled execution to meet.', image: 'https://vishn.pages.dev/vishn-logo.webp' },
  '/conjectures': { title: 'Conjectures / Vishn', description: 'Open research propositions from Vishn, each stated with a test that could revise or reject it.', image: 'https://vishn.pages.dev/artwork/vishn-geometric-field.svg' },
  '/company': { title: 'Company / Vishn', description: 'Vishn is an independent research and engineering effort focused on the foundations of intelligent systems.', image: 'https://vishn.pages.dev/artwork/vishn-institution-field.svg' },
  '/contact': { title: 'Contact / Vishn', description: 'Contact Vishn about research, reproducibility and engineering.', image: 'https://vishn.pages.dev/vishn-logo.webp' },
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

    const canonicalPath = clean.startsWith('/research/') ? clean + '/' : clean;
    const canonicalUrl = 'https://vishn.pages.dev' + (canonicalPath === '/' ? '' : canonicalPath);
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
