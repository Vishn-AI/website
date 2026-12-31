import { ResearchPublicationIndex } from './ResearchPublicationIndex';
const Arrow=()=> <span aria-hidden="true">↗</span>;
const Label=({children}:{children:string})=><p className="v2-eyebrow">{children}</p>;

export function ResearchPage(){return <div className="anth-page anth-research v2-research-page">
  <header className="anth-page-hero">
    <div className="anth-overline"><span>VISHN / RESEARCH</span><span>MATHEMATICS · COMPUTATION · INTELLIGENCE</span></div>
    <Label>RESEARCH</Label>
    <h1>Understanding intelligent systems.</h1>
    <p className="anth-lede">Vishn studies the foundations of intelligence: how systems represent information, learn, reason, remember and act.</p>
    <p className="anth-intro">The programme turns open questions into formal models, executable methods and evaluations. Its public record distinguishes proposals from implementations, results and unresolved limitations.</p>
  </header>
  <section className="anth-section">
    <div className="anth-section-heading"><div><Label>AREAS OF INQUIRY</Label><h2>Questions that guide the work.</h2></div><p>These are connected research problems, not claims of completed capability.</p></div>
    <div className="anth-research-list">
      {[
        ['01','Representation and abstraction','How can internal representations preserve the structure needed for inference, composition and transfer?'],
        ['02','Learning and adaptation','When does a system acquire a reusable method rather than repeat a successful response?'],
        ['03','Memory and temporal state','How should knowledge retain provenance, validity, correction and uncertainty as conditions change?'],
        ['04','Reasoning and planning','How can decisions remain justified by evidence, constraints and observed outcomes?'],
        ['05','Safety and governability','How can authority, corrigibility and safe stopping be built into system architecture?'],
        ['06','Evaluation and scientific method','What makes an experiment reproducible, a comparison meaningful and a claim independently checkable?']
      ].map(([n,title,description])=><article key={n}><span>{n}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}
    </div>
  </section>
  <section className="anth-section anth-record" id="publications">
    <div className="anth-section-heading"><div><Label>PUBLICATIONS &amp; TECHNICAL RECORDS</Label><h2>The research record.</h2></div><p>Working papers, experiments and engineering records. Each item should state its method, evidence status and limits.</p></div>
    <ResearchPublicationIndex/>
  </section>
  <section className="anth-closing"><div><Label>EVIDENCE STANDARD</Label><h2>A claim should not outrun its evidence.</h2></div><div><p>Specification defines the question. Implementation makes the method inspectable. Evaluation tests it against relevant alternatives. Independent replication tests whether the result survives outside the original run.</p><p>A passing software test does not, by itself, establish a general capability.</p></div></section>
</div>}

export function ContactPage(){return <section className="anth-page-hero"><Label>CONTACT</Label><h1>Contact Vishn</h1><p className="anth-lede">For research correspondence and general enquiries.</p><a className="anth-text-link" href="mailto:dhairytopia@gmail.com">Send an email <Arrow/></a></section>}
export function NotFoundPage(){return <section className="anth-page-hero"><Label>404 / NOT FOUND</Label><h1>This page is not here.</h1><p className="anth-lede">The address may have changed. Return to the homepage.</p><a className="anth-text-link" href="/">Vishn home <Arrow/></a></section>}