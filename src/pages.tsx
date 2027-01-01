import { ResearchPublicationIndex } from './ResearchPublicationIndex';
import { ReferenceArtwork } from './ReferenceArtwork';

const Arrow = () => <span aria-hidden="true">↗</span>;
const Label = ({ children }: { children: string }) => <p className="v2-eyebrow">{children}</p>;

const areas = [
  { n:'01', title:'Representation and reasoning', copy:'What forms of representation let a system build useful models, reason across them and recognise when its assumptions no longer fit?', href:'/research/general-intelligence', tag:'FOUNDATIONS' },
  { n:'02', title:'Evidence and memory', copy:'How should a system preserve the origin, timing and reliability of information—and revise its conclusions when the record changes?', href:'/research/evidence-bound-decisions', tag:'INFORMATION' },
  { n:'03', title:'Evidence dependence and provenance', copy:'When do repeated records provide independent corroboration, and when are they copies of the same underlying assertion?', href:'/research/correlated-evidence', tag:'DEPENDENCE' },
  { n:'04', title:'Agency and control', copy:'What conditions must remain true when a decision becomes an external action, and how can the resulting state be checked?', href:'/research/decision-validity', tag:'ACTION' },
];

export function ResearchPage() {
  return <div className="vh-reference-page vh-reference-research research-index-page vishn-research-editorial">
    <header className="vh-reference-page-hero research-index-hero">
      <div className="vh-reference-kicker"><span>VISHN / RESEARCH</span><span>MATHEMATICS · COMPUTATION · INTELLIGENCE</span></div>
      <div className="research-index-hero-grid">
        <div className="research-index-hero-copy">
          <Label>THE RESEARCH PROGRAMME</Label>
          <h1>How intelligent systems form knowledge—and act on it.</h1>
          <p className="vh-reference-deck">We investigate the mechanisms that let systems build representations, revise knowledge, transfer methods and act under uncertainty.</p>
          <p className="vh-reference-body">Each paper makes its question, assumptions, method, results and limitations inspectable. Formal analysis is distinguished from simulation; implementation is distinguished from validation. We publish what the evidence supports, not what a stronger headline would imply.</p>
          <div className="research-index-hero-links"><a href="#publications">Read the research <Arrow/></a><a href="/policy">How we evaluate <Arrow/></a></div>
        </div>
        <figure className="research-index-hero-art editorial-image-plate"><img src="/artwork/vishn-research-field.svg" alt="An original geometric research plate showing interacting systems, measured relations and state transitions."/><figcaption><span>FIG. 02</span><span>GEOMETRY OF INTERDEPENDENT SYSTEMS</span></figcaption></figure>
      </div>
    </header>

    <section className="research-area-section">
      <div className="research-section-heading">
        <div><Label>AREAS OF INVESTIGATION</Label><h2>The questions beneath the capabilities.</h2></div>
        <p>These questions overlap. A system cannot reason well from information it cannot interpret, learn reliably from evidence it cannot assess, or act safely without knowing whether its assumptions still hold.</p>
      </div>
      <div className="research-area-grid">
        {areas.map(area => <a className="research-area-card" key={area.n} href={area.href}>
          <div className="research-area-card-top"><span>{area.n}</span><span>{area.tag}</span></div>
          <h3>{area.title}</h3><p>{area.copy}</p><span className="research-area-link">Explore the questions <Arrow/></span>
        </a>)}
      </div>
    </section>

    <section className="research-publications-section" id="publications">
      <div className="research-section-heading research-publications-heading">
        <div><Label>THREE CORE RESEARCH PAPERS</Label><h2>Three investigations. Three standards of evidence.</h2></div>
        <p>The public catalogue brings together three investigations. They differ in method and evidential status; each makes those boundaries explicit and identifies the work still needed.</p>
      </div>
      <ResearchPublicationIndex/>
    </section>

    <section className="research-method-section">
      <div><Label>READING THE RECORD</Label><h2>What has been shown—and what has not.</h2></div>
      <div className="research-method-copy">
        <p>A formal result establishes what follows from stated assumptions. A synthetic experiment describes behaviour in a defined simulation. An engineering record documents an implementation. Each can be useful; none should be mistaken for the others.</p>
        <p>We report the scope of each test, the baselines used, the limitations observed and the work still required. Where the evidence does not settle a question, we leave it open.</p>
        <a href="/policy">Read the research and evaluation standard <Arrow/></a>
      </div>
    </section>
  </div>;
}

export function ContactPage() {
  return <div className="vh-reference-page"><header className="vh-reference-page-hero"><div className="vh-reference-kicker"><span>VISHN / CONTACT</span><span>RESEARCH CORRESPONDENCE</span></div><div className="vh-reference-page-grid"><div><Label>CONTACT</Label><h1>Correspond with Vishn.</h1><p className="vh-reference-deck">For questions about the research, technical correspondence or general enquiries.</p><a className="vh-reference-text-link" href="https://github.com/Vishn-AI/VishnAI/issues" target="_blank" rel="noreferrer">Open a research discussion <Arrow/></a></div><ReferenceArtwork variant="instrument" className="vh-reference-page-art"/></div></header></div>;
}

export function NotFoundPage() {
  return <section className="vh-reference-page-hero"><Label>404 / NOT FOUND</Label><h1>We could not find that page.</h1><p className="vh-reference-deck">The address may have changed or the page may no longer be available.</p><a className="vh-reference-text-link" href="/">Return to Vishn <Arrow/></a></section>;
}
