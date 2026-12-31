import { ResearchPublicationIndex } from './ResearchPublicationIndex';
const Arrow=()=> <span aria-hidden="true">↗</span>;
const Label=({children}:{children:string})=><p className="v2-eyebrow">{children}</p>;
const areas=[
 ['01','Representation and abstraction','How can a system identify structure that remains useful across different tasks?','/artwork/representation-transfer.svg','A diagram of shared structure across different task families.'],
 ['02','Learning and adaptation','When does improvement persist, and when does it transfer beyond the examples that produced it?','/artwork/learning-transfer.svg','A diagram separating acquisition, delayed retention and transfer.'],
 ['03','Memory and temporal state','How should a system preserve provenance, validity and correction as information changes?','/artwork/field-memory.svg','A visual model of linked observations and temporal paths.'],
 ['04','Reasoning and planning','How can a system select actions under constraints and changing evidence?','/artwork/decision-geometry.svg','A geometric illustration of constraints and admissible decisions.'],
 ['05','Safety and governability','How can authority, verification and safe stopping be built into the system itself?','/artwork/verification-lattice.svg','A diagram of independent checks and verified outcomes.'],
 ['06','Scientific method and evaluation','What evidence supports a claim, and can another person reproduce the result?','/artwork/scientific-method.svg','A diagram of a reproducible experimental cycle.']
];
export function ResearchPage(){return <div className="anth-page anth-research v2-research-page">
 <header className="editorial-hero editorial-hero-split">
  <div className="editorial-hero-copy"><div className="anth-overline"><span>VISHN / RESEARCH</span><span>MATHEMATICS · COMPUTATION · INTELLIGENCE</span></div><Label>RESEARCH</Label><h1>Understanding the foundations of intelligence.</h1><p className="anth-lede">We study how intelligent systems represent information, learn from evidence, reason, remember and act.</p><p className="anth-intro">Our work moves between mathematical questions, computational experiments and systems engineering. We publish the question, the method, the result and the limits of each piece of work.</p></div>
  <figure className="editorial-hero-art"><img src="/artwork/vishn-research-plate.svg" alt="An original geometric study of intersecting relations, coordinate lines and spatial structure."/><figcaption><span>VISHN RESEARCH</span><span>FIG. 01 / STRUCTURE AND RELATION</span></figcaption></figure>
 </header>
 <section className="editorial-section editorial-areas">
  <div className="editorial-section-head"><div><Label>RESEARCH AREAS</Label><h2>Questions across connected fields.</h2></div><p>These areas define the programme of inquiry. They are not claims that the underlying problems have been solved.</p></div>
  <div className="editorial-area-grid">{areas.map(([n,title,description,image,alt])=><article className="editorial-area-card" key={n}><div className="editorial-area-image"><img src={image} alt={alt}/></div><div className="editorial-area-copy"><span>{n} / AREA</span><h3>{title}</h3><p>{description}</p></div></article>)}</div>
 </section>
 <section className="editorial-feature-band"><div className="editorial-feature-image"><img src="/artwork/scientific-method.svg" alt="Research cycle from hypothesis and frozen protocol to execution, independent analysis and replication."/></div><div><Label>HOW WE WORK</Label><h2>Make the question testable.</h2><p>A research record begins with a question that could be answered differently. It defines the method before the result is known, preserves the conditions of the test and records what the evidence does not establish.</p><a className="anth-text-link" href="#publications">Explore the research record <Arrow/></a></div></section>
 <section className="editorial-section anth-record" id="publications">
  <div className="editorial-section-head"><div><Label>PUBLICATIONS &amp; TECHNICAL RECORDS</Label><h2>Research, in the open.</h2></div><p>Working papers, experiments and engineering records. Browse by type or search by subject. Each record includes its evidence status and limitations.</p></div>
  <ResearchPublicationIndex/>
 </section>
 <section className="editorial-closing"><div><Label>OUR EVIDENCE STANDARD</Label><h2>Results are bounded by their methods.</h2></div><div><p>Specifications describe what should be tested. Implementations make a method inspectable. Evaluations compare it with relevant alternatives. Replication asks whether the result holds beyond the original run.</p><p>We distinguish a research question from a result, and a result from a general capability.</p></div></section>
</div>}
export function ContactPage(){return <section className="anth-page-hero"><Label>CONTACT</Label><h1>Contact Vishn</h1><p className="anth-lede">For research correspondence and general enquiries.</p><a className="anth-text-link" href="mailto:dhairytopia@gmail.com">Send an email <Arrow/></a></section>}
export function NotFoundPage(){return <section className="anth-page-hero"><Label>404 / NOT FOUND</Label><h1>This page is not here.</h1><p className="anth-lede">The address may have changed. Return to the homepage.</p><a className="anth-text-link" href="/">Vishn home <Arrow/></a></section>}