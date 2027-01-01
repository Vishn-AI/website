import { ResearchPublicationIndex } from './ResearchPublicationIndex';
import { ReferenceArtwork } from './ReferenceArtwork';

const Arrow = () => <span aria-hidden="true">↗</span>;
const Label = ({ children }: { children: string }) => <p className="v2-eyebrow">{children}</p>;

const areas = [
  { n:'01', title:'Representation and reasoning', copy:'How should an intelligent system construct useful models of a changing world, reason over them and recognise when its abstractions fail?', href:'/research/general-intelligence', tag:'FOUNDATIONS' },
  { n:'02', title:'Evidence and memory', copy:'How should information retain its source, validity, revision history and uncertainty as new observations arrive?', href:'/research/exp-003', tag:'INFORMATION' },
  { n:'03', title:'Learning and generalisation', copy:'When does a learned procedure transfer beyond the examples that produced it, and how can that transfer be measured?', href:'/research/comp-001', tag:'ADAPTATION' },
  { n:'04', title:'Agency and control', copy:'What must remain true between a decision and its execution, and how can a system verify the state it changed?', href:'/research/exp-005', tag:'ACTION' },
];

export function ResearchPage() {
  return <div className="vh-reference-page vh-reference-research research-index-page">
    <header className="vh-reference-page-hero research-index-hero">
      <div className="vh-reference-kicker"><span>VISHN / RESEARCH</span><span>MATHEMATICS · COMPUTATION · INTELLIGENCE</span></div>
      <div className="research-index-hero-grid">
        <div className="research-index-hero-copy">
          <Label>RESEARCH AT VISHN</Label>
          <h1>Understanding intelligence. Building the means to test it.</h1>
          <p className="vh-reference-deck">Our research examines the mechanisms that let intelligent systems represent the world, learn from evidence, reason across domains and act reliably.</p>
          <p className="vh-reference-body">We work across mathematical models, controlled experiments and systems engineering. Each publication states what was investigated, how it was tested and what remains unknown.</p>
          <div className="research-index-hero-links"><a href="#publications">Explore the research <Arrow/></a><a href="/policy">Research standards <Arrow/></a></div>
        </div>
        <ReferenceArtwork variant="cosmos" className="research-index-hero-art"/>
      </div>
    </header>

    <section className="research-area-section">
      <div className="research-section-heading">
        <div><Label>AREAS OF INVESTIGATION</Label><h2>Questions that connect.</h2></div>
        <p>Intelligence is not a single capability. It emerges from interacting mechanisms that must be studied both separately and as a system.</p>
      </div>
      <div className="research-area-grid">
        {areas.map(area => <a className="research-area-card" key={area.n} href={area.href}>
          <div className="research-area-card-top"><span>{area.n}</span><span>{area.tag}</span></div>
          <h3>{area.title}</h3><p>{area.copy}</p><span className="research-area-link">Explore this area <Arrow/></span>
        </a>)}
      </div>
    </section>

    <section className="research-publications-section" id="publications">
      <div className="research-section-heading research-publications-heading">
        <div><Label>PUBLICATIONS AND TECHNICAL RECORDS</Label><h2>The work, with its limits attached.</h2></div>
        <p>Formal working papers, experimental reports, infrastructure records and open programmes. Each entry identifies its evidence status.</p>
      </div>
      <ResearchPublicationIndex/>
    </section>

    <section className="research-method-section">
      <div><Label>HOW WE REPORT RESULTS</Label><h2>A result is only as strong as the test that supports it.</h2></div>
      <div className="research-method-copy">
        <p>We state the question before the method. We compare against relevant baselines, separate development from evaluation, preserve negative findings and make protocols inspectable wherever possible.</p>
        <p>A formal proposition is not an experiment. A synthetic result is not production evidence. A working prototype is not a validated general capability. The distinction belongs in the record.</p>
        <a href="/policy">Read the research and evaluation standard <Arrow/></a>
      </div>
    </section>
  </div>;
}

export function ContactPage() {
  return <div className="vh-reference-page"><header className="vh-reference-page-hero"><div className="vh-reference-kicker"><span>VISHN / CONTACT</span><span>RESEARCH CORRESPONDENCE</span></div><div className="vh-reference-page-grid"><div><Label>CONTACT</Label><h1>Contact Vishn.</h1><p className="vh-reference-deck">For research correspondence and general enquiries.</p><a className="vh-reference-text-link" href="mailto:dhairytopia@gmail.com">Send an email <Arrow/></a></div><ReferenceArtwork variant="instrument" className="vh-reference-page-art"/></div></header></div>;
}

export function NotFoundPage() {
  return <section className="vh-reference-page-hero"><Label>404 / NOT FOUND</Label><h1>This page is not here.</h1><p className="vh-reference-deck">The address may have changed. Return to the homepage.</p><a className="vh-reference-text-link" href="/">Vishn home <Arrow/></a></section>;
}
