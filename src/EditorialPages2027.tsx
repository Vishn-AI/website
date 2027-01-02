import React from 'react';

type LinkProps = { href: string; children: React.ReactNode; primary?: boolean };
const ArrowMark = () => <span className="an-arrow-mark" aria-hidden="true"><svg viewBox="0 0 20 12"><path d="M1 6h16M11 1l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;
const Eyebrow = ({children}:{children:React.ReactNode}) => <p className="an-eyebrow">{children}</p>;
const Action = ({href,children,primary=false}:LinkProps) => <a className={primary?'an-action an-action-primary':'an-action'} href={href} target={href.startsWith('http')?'_blank':undefined} rel={href.startsWith('http')?'noreferrer':undefined}>{children}<ArrowMark/></a>;
const PhotoCredit = ({href,children}:{href:string;children:React.ReactNode}) => <figcaption className="an-photo-credit">Photograph by <a href={href} target="_blank" rel="noreferrer">{children}</a> on Unsplash</figcaption>;

const photos = {
  home: 'https://images.unsplash.com/photo-1795595378621-3d3fbf224c3e?auto=format&fit=crop&w=1800&q=85',
  decision: 'https://images.unsplash.com/photo-1796799427297-62fcf44064f3?auto=format&fit=crop&w=1400&q=85',
  evidence: 'https://images.unsplash.com/photo-1786550653962-7efa6edd983e?auto=format&fit=crop&w=1400&q=85',
  sources: 'https://images.unsplash.com/photo-1796799427537-362c76926f49?auto=format&fit=crop&w=1400&q=85',
  company: 'https://images.unsplash.com/photo-1764728671460-34931d8261f5?auto=format&fit=crop&w=1800&q=85'
};

type Paper = {number:string;category:string;area:string;title:string;summary:string;status:string;href:string;image:string;alt:string;credit:string;creditHref:string};
const papers:Paper[] = [
 {number:'01',category:'FORMAL ANALYSIS',area:'AGENCY AND CONTROL',title:'The validation-to-effect gap in delegated action',summary:'A formal treatment of the interval between validating an operation and its effect. It defines the conditions that must still hold when the target commits the operation, and separates that guarantee from duplicate suppression and outcome verification.',status:'Formal model · confirmatory implementation pending',href:'/research/decision-validity',image:photos.decision,alt:'Precision optical equipment arranged on a laboratory breadboard.',credit:'Arda Atomics',creditHref:'https://unsplash.com/photos/optical-lens-on-laboratory-breadboard-6Jvh9pUWXgs'},
 {number:'02',category:'CONTROLLED SIMULATION',area:'EVIDENCE AND MEMORY',title:'Evidence-bound decisions under delayed correction',summary:'A controlled simulation of decisions made from records that arrive late, conflict with earlier observations or are later corrected. It measures false authorisation and false blocking separately.',status:'50,000 generated cases · synthetic evaluation',href:'/research/evidence-bound-decisions',image:photos.evidence,alt:'Natural light refracted through glass across a pale surface.',credit:'Sina Gulder',creditHref:'https://unsplash.com/photos/refracted-light-patterns-on-white-surface-lAyaGmdWfzI'},
 {number:'03',category:'SYNTHETIC STUDY',area:'SOURCE DEPENDENCE',title:'When many reports are only one source',summary:'A synthetic study of reports that share an underlying origin. It tests when apparent agreement overstates independent support and compares provenance-aware aggregation with flat counting.',status:'100 seeds · 300,000 generated cases · synthetic evaluation',href:'/research/correlated-evidence',image:photos.sources,alt:'Optical components mounted on a precision laboratory table.',credit:'Arda Atomics',creditHref:'https://unsplash.com/photos/optical-components-on-laboratory-table-vjuRFN-SpSk'}
];

const areas = [
 {number:'01',title:'Representation and reasoning',copy:'How a system forms a useful model of its environment, preserves the relations that matter and recognises when its assumptions no longer hold.'},
 {number:'02',title:'Evidence and memory',copy:'How information retains its source, authority, timing and uncertainty—and how conclusions should change when the record changes.'},
 {number:'03',title:'Learning and generalisation',copy:'How experience becomes a reusable method, and how to distinguish transfer to unfamiliar problems from familiarity with examples.'},
 {number:'04',title:'Agency and control',copy:'What must remain true when a decision becomes an external action, and how the resulting state can be established.'}
];

function PaperRows({items}:{items:Paper[]}) {
 return <div className="an-paper-rows">{items.map(p=><article className="an-paper-row" key={p.href}>
  <a className="an-paper-thumb" href={p.href}><img src={p.image} alt={p.alt} loading="lazy"/></a>
  <div className="an-paper-row-copy"><p className="an-card-meta">{p.category}<span>{p.area}</span></p><h3><a href={p.href}>{p.title}</a></h3><p>{p.summary}</p><p className="an-card-status">{p.status}</p><Action href={p.href}>Read the paper</Action></div>
 </article>)}</div>;
}

export function HomePage2027(){
 return <div className="an-page an-home">
  <header className="an-home-hero an-wrap">
   <Eyebrow>VISHN · RESEARCH AND ENGINEERING</Eyebrow>
   <h1>Intelligence depends on more than the right answer.</h1>
   <p className="an-hero-deck">Vishn studies the mathematical and computational foundations of intelligent systems: how they represent the world, reason from evidence, learn new methods and act under changing conditions.</p>
   <div className="an-actions"><Action href="/research" primary>Explore our research</Action><Action href="/company">About Vishn</Action></div>
  </header>
  <section className="an-home-feature">
   <div className="an-wrap">
    <div className="an-feature-label"><Eyebrow>THE QUESTION BEHIND THE WORK</Eyebrow><span>REPRESENTATION · EVIDENCE · ACTION</span></div>
    <figure className="an-home-photo"><img src={photos.home} alt="A glass cube refracts a narrow beam of light across a dark, reflective surface."/><PhotoCredit href="https://unsplash.com/photos/glass-cube-with-colorful-light-refraction-qldMRfbqU_8">Preillumination SeTh</PhotoCredit></figure>
    <div className="an-home-feature-copy"><h2>A system must know what has changed before it can know what to do.</h2><p>An answer can be correct for the information that produced it and wrong for the world as it now stands. The same problem appears in reasoning, memory, learning and action: a capability is only useful when the conditions that support it remain valid.</p><Action href="/research">See how we investigate these questions</Action></div>
   </div>
  </section>
  <section className="an-wrap an-home-research">
   <div className="an-section-heading"><div><Eyebrow>SELECTED RESEARCH</Eyebrow><h2>Questions made precise.</h2></div><p>Three current investigations examine decision validity, changing evidence and the dependence between apparently separate sources.</p></div>
   <PaperRows items={papers}/>
   <div className="an-section-end"><Action href="/research">All research</Action></div>
  </section>
  <section className="an-home-areas">
   <div className="an-wrap"><div className="an-section-heading"><div><Eyebrow>RESEARCH AREAS</Eyebrow><h2>Four connected lines of inquiry.</h2></div><p>The questions are distinct. The capabilities are not independent: reasoning depends on representation, learning depends on evidence, and action depends on a valid account of the world.</p></div>
    <div className="an-area-grid">{areas.map(a=><article key={a.number}><span>{a.number}</span><h3>{a.title}</h3><p>{a.copy}</p></article>)}</div>
   </div>
  </section>
  <section className="an-home-method an-wrap"><div><Eyebrow>METHOD</Eyebrow><h2>Evidence determines what we can say.</h2></div><div><p>We define the question, examine the closest prior work and state the assumptions before interpreting a result. Methods, findings and limitations belong in the same record. Formal arguments, simulations and implemented systems are described as different kinds of evidence.</p><Action href="/policy">Read our research principles</Action></div></section>
 </div>;
}

export function ResearchPage2027(){
 return <div className="an-page an-research">
  <header className="an-page-hero an-wrap"><Eyebrow>VISHN / RESEARCH</Eyebrow><h1>Research into the mechanisms of intelligence.</h1><p className="an-hero-deck">We study how intelligent systems represent the world, reason from evidence, learn beyond experience and act under changing conditions.</p><p className="an-hero-copy">The work moves between mathematical analysis, computational models and controlled experiments. Each publication states its question, method, evidence and limitations.</p></header>
  <section className="an-research-areas"><div className="an-wrap"><div className="an-section-heading"><div><Eyebrow>AREAS OF RESEARCH</Eyebrow><h2>Capabilities and their dependencies.</h2></div><p>Reliable intelligence depends on more than any single capability. These four areas organise the questions Vishn investigates.</p></div><div className="an-area-grid">{areas.map(a=><article key={a.number}><span>{a.number}</span><h3>{a.title}</h3><p>{a.copy}</p></article>)}</div></div></section>
  <section className="an-featured-investigation"><div className="an-wrap">
   <div className="an-feature-label"><Eyebrow>FEATURED INVESTIGATION</Eyebrow><span>01 / AGENCY AND CONTROL</span></div>
   <a className="an-featured-photo" href="/research/decision-validity"><img src={photos.decision} alt="Precision optical components arranged on a laboratory breadboard." loading="lazy"/></a>
   <div className="an-featured-copy"><div><p className="an-card-meta">FORMAL ANALYSIS <span>VISHN RESEARCH</span></p><h2><a href="/research/decision-validity">A decision can be valid when checked—and invalid when it takes effect.</a></h2></div><div><p>An agent may validate an operation against one state and execute it against another. This paper formalises the interval between validation and effect, then identifies the assumptions required for a target to enforce validity at commit time.</p><p className="an-card-status">Formal working paper · Version 0.2</p><Action href="/research/decision-validity">Read the paper</Action></div></div>
  </div></section>
  <section className="an-wrap an-publications"><div className="an-section-heading"><div><Eyebrow>PUBLICATIONS</Eyebrow><h2>Further investigations.</h2></div><p>Two complementary studies examine how decisions should respond when evidence changes and when reports share an underlying source.</p></div><PaperRows items={papers.slice(1)}/></section>
  <section className="an-research-note"><div className="an-wrap"><Eyebrow>HOW TO READ THE RECORD</Eyebrow><h2>Different methods establish different things.</h2><p>A formal result establishes what follows from stated assumptions. A simulation describes behaviour within a specified generator. An engineering record documents an implementation. The evidence class and its limits are stated with each publication.</p><Action href="/policy">Research and evaluation principles</Action></div></section>
 </div>;
}

export function CompanyPage2027(){
 return <div className="an-page an-company">
  <header className="an-page-hero an-wrap"><Eyebrow>VISHN / COMPANY</Eyebrow><h1>An independent research initiative.</h1><p className="an-hero-deck">Developing the mathematical and computational foundations of intelligent systems.</p><p className="an-hero-copy">Vishn brings together questions from mathematics, computer science and experimental engineering to study how intelligent systems work—and how their capabilities can be examined.</p></header>
  <figure className="an-company-photo"><img src={photos.company} alt="A quiet library interior with long rows of shelves and natural light." loading="lazy"/><PhotoCredit href="https://unsplash.com/photos/a-library-aisle-with-bookshelves-and-sunlight-through-window-xmeRBPunJR8">Jason Leung</PhotoCredit></figure>
  <section className="an-wrap an-company-purpose"><Eyebrow>OUR PURPOSE</Eyebrow><div><h2>To understand intelligence at the level of its mechanisms.</h2><p>We investigate how a system forms an account of the world, updates that account as evidence changes, acquires methods that transfer and acts in ways that remain accountable to the conditions behind its decisions.</p><p>Mathematical statements, executable systems and experiments each have a place in the programme. Each is judged by the evidence appropriate to it.</p></div></section>
  <section className="an-company-work"><div className="an-wrap"><Eyebrow>HOW THE WORK IS ORGANISED</Eyebrow><h2>Research, engineering and evaluation.</h2><div className="an-company-columns"><article><span>01</span><h3>Research</h3><p>Formulate questions, examine prior work, identify assumptions and develop models that make the problem precise.</p></article><article><span>02</span><h3>Engineering</h3><p>Build computational systems whose state, interfaces and behaviour can be inspected.</p></article><article><span>03</span><h3>Evaluation</h3><p>Compare against meaningful baselines, test under changed conditions and report failures alongside successful results.</p></article></div></div></section>
  <section className="an-wrap an-company-record"><Eyebrow>PUBLIC RECORD</Eyebrow><h2>The work should be open to examination.</h2><p>Research papers, technical records and source repositories provide the material needed to inspect what has been proposed, implemented and evaluated.</p><div className="an-actions"><Action href="/research" primary>Explore the research</Action><Action href="https://github.com/Vishn-AI/VishnAI">Engineering repository</Action></div></section>
 </div>;
}

const principles=[
 ['01','Research questions','Define the phenomenon, assumptions and scope before interpreting an outcome. State what observation would weaken or reject the claim.'],
 ['02','Prior work','Examine the closest literature and identify the precise contribution. Distinguish a new question from a formalisation, implementation, empirical result or replication.'],
 ['03','Evidence and uncertainty','Keep conjecture, specification, implementation, evaluation and replication distinct. Preserve negative and inconclusive findings.'],
 ['04','Methods and reproducibility','Record source versions, dependencies, data provenance, inputs, seeds, configurations, analysis code and execution environment.'],
 ['05','Evaluation','Use relevant baselines and held-out conditions. Report denominators, uncertainty and failure modes. Synthetic performance is not production performance.'],
 ['06','Systems and external action','Technical access is not permission. Authority must be explicit, scoped, current and revocable. Consequential actions require approval and an inspectable outcome.'],
 ['07','Safety and privacy','Apply least privilege, bounded execution, safe stopping and recovery. Collect only information needed for a stated purpose.'],
 ['08','Communication and correction','Describe what is implemented, tested and still planned. Label synthetic data and conceptual illustrations. Correct material errors and preserve revision history.']
];
export function PolicyPage2027(){
 return <div className="an-page an-policy">
  <header className="an-page-hero an-wrap"><Eyebrow>VISHN / PRINCIPLES</Eyebrow><h1>Research should be open to examination.</h1><p className="an-hero-deck">The standards that govern the questions we ask, the systems we build and the claims we publish.</p><p className="an-hero-copy">These principles apply to research design, implementation, evaluation, publication and correction.</p></header>
  <section className="an-policy-intro an-wrap"><h2>Evidence governs the claim. Authority governs the action.</h2><p>A result should be no broader than the method that supports it. An action should be no broader than the authority that permits it. Both requirements apply throughout the work.</p></section>
  <section className="an-policy-list an-wrap"><Eyebrow>THE PRINCIPLES</Eyebrow>{principles.map(([n,t,c])=><article key={n}><span>{n}</span><div><h2>{t}</h2><p>{c}</p></div></article>)}</section>
  <section className="an-policy-end"><div className="an-wrap"><h2>Corrections are part of the record.</h2><p>Questions about methods, reproducibility or material errors can be raised through the public research repository.</p><Action href="https://github.com/Vishn-AI/VishnAI/issues" primary>Open a research discussion</Action></div></section>
 </div>;
}

const systemParts=[
 ['01','Persistent state','Objectives, evidence, work items and execution history must survive sessions and restarts. Recovery must preserve the distinction between a completed operation and an uncertain one.'],
 ['02','Research execution','An experiment needs a versioned protocol, controlled inputs, bounded execution, retained outputs and a reproducible record of what ran.'],
 ['03','Evidence and memory','Information retains source identity, valid time, receipt time, revision history and uncertainty. Relevance alone does not establish truth.'],
 ['04','Verification and control','Independent checks establish the resulting state. External actions require explicit authority, scoped permissions, safe stopping and a recovery path.']
];
export function SystemsPage2027(){
 return <div className="an-page an-systems"><header className="an-page-hero an-wrap"><Eyebrow>VISHN / SYSTEMS</Eyebrow><h1>Building systems that can carry work across time.</h1><p className="an-hero-deck">The engineering foundations for persistent research, controlled execution and verifiable outcomes.</p><p className="an-hero-copy">A reliable system preserves the context behind its decisions, makes its actions inspectable and establishes what happened after execution.</p></header>
  <section className="an-system-overview"><div className="an-wrap"><Eyebrow>ENGINEERING FOUNDATIONS</Eyebrow><h2>Four requirements shape the architecture.</h2><div className="an-system-grid">{systemParts.map(([n,t,c])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{c}</p></article>)}</div></div></section>
  <section className="an-wrap an-system-cycle"><Eyebrow>OPERATING MODEL</Eyebrow><h2>From observation to evaluation.</h2><ol>{[['Observe','Collect relevant state and preserve its source.'],['Interpret','Resolve context and compare explanations.'],['Plan','Choose bounded work with explicit preconditions.'],['Execute','Act only within granted authority.'],['Verify','Check the resulting state independently.'],['Evaluate','Compare the outcome with the stated objective.']].map(([t,c],i)=><li key={t}><span>0{i+1}</span><div><h3>{t}</h3><p>{c}</p></div></li>)}</ol></section>
  <section className="an-system-end"><div className="an-wrap"><h2>Implementation is measured by what can be demonstrated.</h2><p>Source code, tests and engineering records provide the basis for examining the current system.</p><Action href="https://github.com/Vishn-AI/VishnAI" primary>Inspect the engineering repository</Action></div></section>
 </div>;
}

export function ContactPage2027(){
 return <div className="an-page an-contact"><header className="an-page-hero an-wrap"><Eyebrow>VISHN / CONTACT</Eyebrow><h1>Correspond with Vishn.</h1><p className="an-hero-deck">Research questions, technical correspondence and collaboration enquiries.</p></header>
  <section className="an-contact-list an-wrap"><article><div><h2>Research and technical discussion</h2><p>Questions about methods, source code, reproducibility and technical work.</p></div><Action href="https://github.com/Vishn-AI/VishnAI/issues">Open GitHub discussions</Action></article><article><div><h2>Community</h2><p>General discussion and updates from the research community.</p></div><Action href="https://discord.gg/g2ZrucgvT">Join the community</Action></article></section>
 </div>;
}
