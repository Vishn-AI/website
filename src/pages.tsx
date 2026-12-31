import { ResearchPublicationIndex } from './ResearchPublicationIndex';
const Arrow=()=> <span aria-hidden="true">↗</span>;
const Label=({children}:{children:string})=><p className="v2-eyebrow">{children}</p>;
const areas=[
 ['01','Representation','How can a system form useful abstractions and preserve the structure that matters?'],
 ['02','Learning and adaptation','What makes an improvement persist, and when does it transfer to a new task?'],
 ['03','Memory and knowledge','How should a system record sources, time, revisions and uncertainty?'],
 ['04','Reasoning and control','How can a system plan, act and verify outcomes under changing conditions?'],
 ['05','Evaluation and safety','What evidence supports a capability claim, and where should a system stop?']
];
export function ResearchPage(){return <div className="ah-page ah-research-page">
 <header className="ah-page-hero"><div className="ah-page-kicker"><span>VISHN / RESEARCH</span><span>MATHEMATICS · COMPUTATION · INTELLIGENCE</span></div><div className="ah-page-hero-grid"><div><Label>RESEARCH</Label><h1>We study how intelligent systems work.</h1><p className="ah-page-deck">Our research examines the mechanisms behind learning, reasoning, memory and action.</p><p className="ah-page-intro">The programme combines mathematical analysis, controlled experiments and systems engineering. Each public record states its question, method, findings and limitations.</p></div><figure className="ah-page-art"><img src="/artwork/classical-study.svg" alt="An original engraved study of a classical head within a geometric construction."/><figcaption>VISHN RESEARCH / PLATE 01</figcaption></figure></div></header>
 <section className="ah-section ah-research-areas"><div className="ah-section-heading"><div><Label>AREAS OF STUDY</Label><h2>Connected questions. Distinct tests.</h2></div><p>These are active areas of inquiry, not claims that the underlying problems have been solved.</p></div><div className="ah-area-list">{areas.map(([n,title,copy])=><article key={n}><span>{n}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></section>
 <section className="ah-research-record" id="publications"><div className="ah-section-heading"><div><Label>PUBLICATIONS AND TECHNICAL RECORDS</Label><h2>The work, in detail.</h2></div><p>Research programmes, experiments, working papers and infrastructure records. Search by topic or filter by type.</p></div><ResearchPublicationIndex/></section>
 <section className="ah-research-note"><div><Label>HOW TO READ THE RECORD</Label><h2>Evidence has a scope.</h2></div><p>A result is meaningful only within the conditions under which it was obtained. Synthetic studies are labelled as synthetic. Open questions remain open. Where an experiment has not been run, we say so.</p></section>
</div>}
export function ContactPage(){return <section className="ah-page-hero"><Label>CONTACT</Label><h1>Contact Vishn</h1><p className="ah-page-deck">For research correspondence and general enquiries.</p><a className="ah-text-link" href="mailto:dhairytopia@gmail.com">Send an email <Arrow/></a></section>}
export function NotFoundPage(){return <section className="ah-page-hero"><Label>404 / NOT FOUND</Label><h1>This page is not here.</h1><p className="ah-page-deck">The address may have changed. Return to the homepage.</p><a className="ah-text-link" href="/">Vishn home <Arrow/></a></section>}