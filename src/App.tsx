import { useEffect, useLayoutEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { NotFoundPage } from './pages';
import { HomePage2027, ResearchPage2027, CompanyPage2027, PolicyPage2027, SystemsPage2027, ContactPage2027 } from './EditorialPages2027';
import { ResearchPaperPage } from './ResearchPaperPage';
import { ResearchArticlePage } from './ResearchArticles';
import { ResearchStudyPage } from './ResearchStudies';
import { GeneralIntelligenceProgrammePage } from './GeneralIntelligenceProgrammePage';
import { ConjecturesPage } from './ConjecturesPage';
import { ResearchInfrastructurePage } from './ResearchInfrastructurePages';

function route(path: string) {
  const clean = path.replace(/\/$/, '') || '/';
  if (clean === '/') return <HomePage2027 />;
  if (clean === '/systems') return <SystemsPage2027 />;
  if (clean === '/research') return <ResearchPage2027 />;
  if (clean === '/research/general-intelligence') return <GeneralIntelligenceProgrammePage />;
  if (clean === '/research/exp-002') return <ResearchStudyPage slug="exp-002" />;
  if (clean === '/research/exp-003') return <ResearchStudyPage slug="exp-003" />;
  if (clean === '/research/exp-004') return <ResearchStudyPage slug="exp-004" />;
  if (clean === '/research/exp-006') return <ResearchStudyPage slug="exp-006" />;
  if (clean === '/research/vishn-r001') return <ResearchStudyPage slug="vishn-r001" />;
  if (clean === '/research/decision-validity') return <ResearchPaperPage />;
  if (clean === '/research/evidence-bound-decisions') return <ResearchStudyPage slug="exp-002" />;
  if (clean === '/research/correlated-evidence') return <ResearchStudyPage slug="exp-004" />;
  if (clean === '/research/exp-005') return <ResearchPaperPage />;
  if (clean === '/research/comp-001') return <ResearchArticlePage slug="comp-001" />;
  if (clean === '/research/genesis-001') return <ResearchInfrastructurePage slug="genesis-001" />;
  if (clean === '/research/vsk-001') return <ResearchInfrastructurePage slug="vsk-001" />;
  if (clean === '/research/ced-001') return <ResearchInfrastructurePage slug="ced-001" />;
  if (clean === '/research/r001') return <ResearchStudyPage slug="vishn-r001" />;
  if (clean === '/research/evidence-gated-evolution') return <ResearchArticlePage slug="evidence-gated-evolution" />;
  if (clean === '/policy') return <PolicyPage2027 />;
  if (clean === '/conjectures') return <ConjecturesPage />;
  if (clean === '/company') return <CompanyPage2027 />;
  if (clean === '/contact') return <ContactPage2027 />;
  return <NotFoundPage />;
}
type PageMetadata = { title: string; description: string; image: string; type?: string; publishedTime?: string };
const pageMetadata: Record<string, PageMetadata> = {
  '/': { title: 'Home / Vishn', description: 'Vishn investigates the principles that let intelligent systems form useful models, learn from evidence and act reliably.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg' },
  '/contact': { title: 'Contact / Vishn', description: 'Research correspondence and technical enquiries for Vishn.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg' },
  '/systems': { title: 'Systems / Vishn', description: 'The engineering foundation for persistent research execution, evidence records and verified action, including current limitations.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg' },
  '/research': { title: 'Research / Vishn', description: 'A research programme examining representation, evidence, learning and reliable action through formal models, controlled experiments and technical work.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg' },
  '/research/general-intelligence': { title: 'General intelligence / Vishn', description: 'A research agenda for representation, reasoning, memory, learning, planning and scientific discovery.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg', type: 'article' },
  '/research/exp-003': { title: 'Bitemporal authority selection / Vishn', description: 'A six-history semantic counterexample study of valid time, transaction time and authority-ranked evidence.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg', type: 'article', publishedTime: '2026-12-21' },
  '/research/exp-006': { title: 'Provenance-aware operational state / Vishn', description: 'A synthetic pilot and negative result for provenance-aware temporal state under operational faults.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg', type: 'article', publishedTime: '2026-12-24' },
  '/research/vishn-r001': { title: 'Verified intervention-based self-correction / Vishn', description: 'A bounded synthetic evaluation of postcondition-verified intervention learning in a finite control environment.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg', type: 'article', publishedTime: '2026-12-26' },
  '/research/comp-001': { title: 'Compositional program induction / Vishn', description: 'A bounded experiment on identifying hidden primitive transformations and composing them on held-out programs.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg', type: 'article', publishedTime: '2026-12-30' },
  '/research/genesis-001': { title: 'Research runtime / Vishn', description: 'A technical record of the evidence-gated experiment runtime and its current limits.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg', type: 'article', publishedTime: '2026-12-24' },
  '/research/vsk-001': { title: 'Task execution kernel / Vishn', description: 'A technical record of the bounded task-execution kernel and its current limits.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg', type: 'article', publishedTime: '2026-12-24' },
  '/research/ced-001': { title: 'Declarative execution model / Vishn', description: 'A technical record of a finite declarative formalism for typed entities, state, guarded transitions and invariants.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg', type: 'article', publishedTime: '2026-12-24' },
  '/research/evidence-gated-evolution': { title: 'Evidence-gated evolution / Vishn', description: 'An engineering research note on bounded candidate search, holdout evaluation and authorised policy promotion.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg', type: 'article', publishedTime: '2026-12-30' },
  '/research/r001': { title: 'Research / Vishn', description: 'Vishn research programme and selected publications.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg' },
  '/conjectures': { title: 'Conjectures / Vishn', description: 'Open research propositions with explicit assumptions, proposed tests and conditions that could weaken or falsify them.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg' },
  '/research/exp-002': { title: 'Evidence-bound decisions / Vishn', description: 'A synthetic experiment on decisions under delayed evidence corrections, with false authorisation and blocking costs reported.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg', type: 'article' },
  '/research/exp-004': { title: 'Correlated evidence / Vishn', description: 'A synthetic study of source dependence and aggregation when reports are copied from shared origins.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg', type: 'article' },
  '/research/decision-validity': { title: 'The validation-to-effect gap / Vishn', description: 'A formal model of decision validity when delegated actions cross a changing state boundary.', image: 'https://vishn.pages.dev/artwork/editorial-decision.svg', type: 'article', publishedTime: '2026-12-30' },
  '/research/evidence-bound-decisions': { title: 'Evidence-bound decisions / Vishn', description: 'A controlled simulation of decisions under delayed evidence correction, including the cost of conservative blocking.', image: 'https://vishn.pages.dev/artwork/editorial-evidence.svg', type: 'article', publishedTime: '2026-12-24' },
  '/research/correlated-evidence': { title: 'Correlated evidence / Vishn', description: 'A synthetic study of source dependence and false corroboration in aggregated reports.', image: 'https://vishn.pages.dev/artwork/editorial-sources.svg', type: 'article', publishedTime: '2026-12-23' },
  '/research/exp-005': { title: 'The validation-to-effect gap / Vishn', description: 'A formal model of decision validity when delegated actions cross a changing state boundary.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg', type: 'article', publishedTime: '2026-12-30' },
  '/company': { title: 'Company / Vishn', description: 'An independent research and engineering effort studying the mechanisms behind intelligent systems.', image: 'https://vishn.pages.dev/artwork/editorial-intelligence.svg' },
  '/policy': { title: 'Policy / Vishn', description: 'The standards governing research integrity, evaluation, reproducibility, privacy and controlled execution at Vishn.', image: 'https://vishn.pages.dev/artwork/editorial-decision.svg' },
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
  return <div className="site-shell"><SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen}/><main id="main" tabIndex={-1}>{route(path)}</main><SiteFooter/></div>;
}
