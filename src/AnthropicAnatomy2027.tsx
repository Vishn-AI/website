import type { ReactNode } from 'react';

const Mark = () => <span className="an-link-mark" aria-hidden="true"><svg viewBox="0 0 20 12"><path d="M1 6h16M12 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;
const Eyebrow = ({children}:{children:ReactNode}) => <p className="an-eyebrow">{children}</p>;
const Action = ({href,children,primary=false}:{href:string;children:ReactNode;primary?:boolean}) => <a className={primary?'an-action an-action-primary':'an-action'} href={href}>{children}<Mark/></a>;

const papers = [
 {category:'FORMAL ANALYSIS',area:'AGENCY AND CONTROL',title:'The validation-to-effect gap in delegated action',summary:'A formal model of the interval between approving an operation and the moment it takes effect. It specifies the conditions required for validity at the point of effect, and distinguishes conditional commit from fencing, idempotency and outcome verification.',status:'Formal working paper · confirmatory implementation pending',href:'/research/decision-validity'},
 {category:'SYNTHETIC EXPERIMENT',area:'EVIDENCE AND MEMORY',title:'Evidence-bound decisions under delayed correction',summary:'A controlled study of decisions made from records that arrive late or are later corrected. It measures false authorisation alongside false blocking, making the cost of conservative decisions visible.',status:'50,000 generated cases · results limited to the declared generator',href:'/research/evidence-bound-decisions'},
 {category:'SYNTHETIC STUDY',area:'SOURCE DEPENDENCE',title:'When many reports are only one source',summary:'A study of false corroboration when several reports descend from the same origin. It compares flat aggregation with source-group balancing under controlled dependence.',status:'100 seeds · 300,000 generated cases · synthetic evaluation',href:'/research/correlated-evidence'}
];

const areas = [
 {n:'01',title:'Representation and reasoning',copy:'How systems form useful models of their environment, preserve relevant relationships and recognise when their assumptions no longer fit.'},
 {n:'02',title:'Evidence and memory',copy:'How information retains its origin, authority, timing and uncertainty—and how conclusions should change when the record changes.'},
 {n:'03',title:'Learning and generalisation',copy:'How experience becomes a reusable method, and how to distinguish transfer to unfamiliar problems from familiarity with examples.'},
 {n:'04',title:'Agency and control',copy:'How a decision becomes an external action, which conditions must still hold, and how the resulting state can be established.'}
];

export function HomePageAnatomy(){
 return <div className="an-page an-home">
  <header className="an-home-hero an-wrap">
   <Eyebrow>VISHN · INDEPENDENT RESEARCH IN INTELLIGENCE</Eyebrow>
   <h1>We study the mechanisms that make intelligence possible.</h1>
   <p className="an-hero-deck">An independent research initiative developing the mathematical and computational foundations of intelligent systems.</p>
   <p className="an-hero-copy">Our work examines how systems represent the world, reason from evidence, learn beyond examples and act in changing environments.</p>
   <div className="an-actions"><Action href="/research" primary>Explore our research</Action><Action href="/company">About Vishn</Action></div>
  </header>
  <section className="an-home-lead">
   <div className="an-wrap an-lead-heading"><Eyebrow>THE QUESTION</Eyebrow><h2>What must a system understand before it can act?</h2><p>Producing an answer is one part of intelligence. A capable system must also form a useful account of its environment, decide what evidence warrants belief, revise that account when circumstances change, and carry a method into situations it has not encountered before.</p></div>
   <div className="an-image-wide" role="img" aria-label="Editorial photograph illustrating the study of intelligence."><img src="/images/vishn-intelligence-study.webp" alt="A sculptural study of light, form and geometry in a quiet research space."/></div>
  </section>
  <section className="an-wrap an-selected">
   <div className="an-section-heading"><div><Eyebrow>SELECTED RESEARCH</Eyebrow><h2>Questions made precise.</h2></div><Action href="/research">View all research</Action></div>
   <div className="an-paper-grid">{papers.map((p,i)=><article className="an-paper-card" key={p.href}><p className="an-card-index">0{i+1}</p><p className="an-card-meta">{p.category}<span>{p.area}</span></p><h3><a href={p.href}>{p.title}</a></h3><p className="an-card-summary">{p.summary}</p><p className="an-card-status">{p.status}</p><Action href={p.href}>Read the paper</Action></article>)}</div>
  </section>
  <section className="an-research-areas">
   <div className="an-wrap"><div className="an-section-heading"><div><Eyebrow>RESEARCH AREAS</Eyebrow><h2>Four connected lines of inquiry.</h2></div><p>The questions are distinct, but the capabilities depend on one another. A system cannot reason well from information it cannot interpret, or act reliably when the conditions behind its decision have changed.</p></div>
    <div className="an-area-grid">{areas.map(a=><article key={a.n}><span>{a.n}</span><h3>{a.title}</h3><p>{a.copy}</p></article>)}</div>
   </div>
  </section>
  <section className="an-method an-wrap"><Eyebrow>METHOD</Eyebrow><div><h2>Evidence determines what we can say.</h2><p>We define the question, examine the closest prior work and state the assumptions before interpreting a result. We publish methods with findings, preserve negative results and distinguish formal arguments, simulations and implemented systems.</p><Action href="/policy">Read our research principles</Action></div></section>
 </div>;
}

export function ResearchIndexAnatomy(){
 return <div className="an-page an-research">
  <header className="an-page-hero an-wrap"><Eyebrow>VISHN / RESEARCH</Eyebrow><h1>Research into the foundations of intelligent systems.</h1><p className="an-hero-deck">We study the mechanisms through which systems represent, reason, learn and act.</p><p className="an-hero-copy">The work combines mathematical analysis, computational models and controlled experiments. Each publication states its question, method, evidence and limitations.</p></header>
  <section className="an-wrap an-research-areas"><div className="an-section-heading"><div><Eyebrow>AREAS OF RESEARCH</Eyebrow><h2>Capabilities and their dependencies.</h2></div><p>Intelligence is not one operation. It emerges from abilities that must work together and remain reliable under changing conditions.</p></div><div className="an-area-grid">{areas.map(a=><article key={a.n}><span>{a.n}</span><h3>{a.title}</h3><p>{a.copy}</p></article>)}</div></section>
  <section className="an-featured-work"><div className="an-wrap"><div className="an-featured-heading"><Eyebrow>FEATURED INVESTIGATION</Eyebrow><p>01 / AGENCY AND CONTROL</p></div><div className="an-featured-grid"><div><h2>When is a decision still valid at the moment it takes effect?</h2><p>An agent can validate an operation and still execute it under a different state. This work formalises the interval between validation and effect, then identifies the assumptions required for a target to enforce validity at commit time.</p><p className="an-card-status">Formal working paper · Version 0.2</p><Action href="/research/decision-validity" primary>Read the paper</Action></div><div className="an-featured-image"><img src="/images/vishn-decision-boundary.webp" alt="A monumental stone threshold crossed by a narrow line of natural light."/></div></div></div></section>
  <section className="an-wrap an-publications"><div className="an-section-heading"><div><Eyebrow>PUBLICATIONS</Eyebrow><h2>Research papers and reports.</h2></div><p>Three current investigations. Their evidence classes are stated individually and should not be treated as interchangeable.</p></div><div className="an-publication-list">{papers.map((p,i)=><article key={p.href}><span className="an-publication-no">0{i+1}</span><div className="an-publication-copy"><p className="an-card-meta">{p.category}<span>{p.area}</span></p><h3><a href={p.href}>{p.title}</a></h3><p>{p.summary}</p><p className="an-card-status">{p.status}</p></div><Action href={p.href}>Read</Action></article>)}</div></section>
  <section className="an-research-note"><div className="an-wrap"><Eyebrow>HOW TO READ THE RECORD</Eyebrow><h2>Different methods establish different things.</h2><p>A formal result establishes what follows from stated assumptions. A simulation describes behaviour in a specified generator. An engineering record documents an implementation. We identify which kind of evidence supports each statement and where further work is required.</p><Action href="/policy">Research and evaluation principles</Action></div></section>
 </div>;
}

export function CompanyAnatomy(){
 return <div className="an-page an-company">
  <header className="an-page-hero an-wrap"><Eyebrow>VISHN / COMPANY</Eyebrow><h1>An independent research initiative.</h1><p className="an-hero-deck">Developing the mathematical and computational foundations of intelligent systems.</p><p className="an-hero-copy">Vishn brings together questions from mathematics, computer science and experimental engineering to study how intelligent systems work—and how their capabilities can be examined.</p></header>
  <div className="an-company-image"><img src="/images/vishn-institution.webp" alt="A quiet monumental research interior, shaped by natural light and precise architectural forms."/></div>
  <section className="an-wrap an-company-purpose"><Eyebrow>OUR PURPOSE</Eyebrow><h2>To understand intelligence at the level of its mechanisms.</h2><div><p>We investigate how a system forms an account of the world, updates that account as evidence changes, acquires methods that transfer and acts in ways that remain accountable to the conditions behind its decisions.</p><p>The work is organised around research questions rather than product announcements. Mathematical statements, executable systems and experiments each have a place in the programme, but each must be judged by the evidence appropriate to it.</p></div></section>
  <section className="an-company-work"><div className="an-wrap"><Eyebrow>HOW THE WORK IS ORGANISED</Eyebrow><h2>Research, engineering and evaluation.</h2><div className="an-company-columns"><article><span>01</span><h3>Research</h3><p>Formulate questions, examine prior work, identify assumptions and develop models that make the problem precise.</p></article><article><span>02</span><h3>Engineering</h3><p>Build computational systems that make their state, interfaces and behaviour available for inspection.</p></article><article><span>03</span><h3>Evaluation</h3><p>Compare against meaningful baselines, test under changed conditions and report failures alongside successful results.</p></article></div></div></section>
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
export function PolicyAnatomy(){
 return <div className="an-page an-policy"><header className="an-page-hero an-wrap"><Eyebrow>VISHN / PRINCIPLES</Eyebrow><h1>How we conduct research.</h1><p className="an-hero-deck">A public standard for the questions we ask, the systems we build and the claims we make.</p><p className="an-hero-copy">These principles govern research design, implementation, evaluation, publication and correction. They are intended to make the work open to scrutiny.</p></header>
  <section className="an-wrap an-policy-intro"><h2>Evidence governs the claim. Authority governs the action.</h2><p>A result should be no broader than the method that supports it. An action should be no broader than the authority that permits it. Both requirements apply throughout the work.</p></section>
  <section className="an-wrap an-policy-list"><Eyebrow>THE PRINCIPLES</Eyebrow>{principles.map(([n,t,c])=><article key={n}><span>{n}</span><div><h2>{t}</h2><p>{c}</p></div></article>)}</section>
  <section className="an-policy-end"><div className="an-wrap"><h2>Corrections are part of the record.</h2><p>Questions about methods, reproducibility or material errors can be raised through the public research repository.</p><Action href="https://github.com/Vishn-AI/VishnAI/issues" primary>Open a research discussion</Action></div></section>
 </div>;
}

const systemParts=[
 ['01','Persistent state','Objectives, evidence, work items and execution history must survive sessions and restarts. Recovery must preserve the distinction between a completed operation and an uncertain one.'],
 ['02','Research execution','An experiment needs a versioned protocol, controlled inputs, bounded execution, retained outputs and a reproducible record of what ran.'],
 ['03','Evidence and memory','Information retains source identity, valid time, receipt time, revision history and uncertainty. Relevance alone does not establish truth.'],
 ['04','Verification and control','Independent checks establish the resulting state. External actions require explicit authority, scoped permissions, safe stopping and a recovery path.']
];
export function SystemsAnatomy(){
 return <div className="an-page an-systems"><header className="an-page-hero an-wrap"><Eyebrow>VISHN / SYSTEMS</Eyebrow><h1>Building systems that can carry work across time.</h1><p className="an-hero-deck">The engineering foundations for persistent research, controlled execution and verifiable outcomes.</p><p className="an-hero-copy">A reliable system must preserve the context behind its decisions, make its actions inspectable and establish what happened after execution.</p></header>
  <section className="an-system-overview"><div className="an-wrap"><Eyebrow>ENGINEERING FOUNDATIONS</Eyebrow><h2>Four requirements shape the architecture.</h2><div className="an-system-grid">{systemParts.map(([n,t,c])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{c}</p></article>)}</div></div></section>
  <section className="an-wrap an-system-cycle"><Eyebrow>OPERATING MODEL</Eyebrow><h2>From observation to evaluation.</h2><ol>{[['Observe','Collect relevant state and preserve its source.'],['Interpret','Resolve context and compare explanations.'],['Plan','Choose bounded work with explicit preconditions.'],['Execute','Act only within granted authority.'],['Verify','Check the resulting state independently.'],['Evaluate','Compare the outcome with the stated objective.']].map(([t,c],i)=><li key={t}><span>0{i+1}</span><div><h3>{t}</h3><p>{c}</p></div></li>)}</ol></section>
  <section className="an-system-end"><div className="an-wrap"><h2>Implementation is measured by what can be demonstrated.</h2><p>Source code, tests and engineering records provide the basis for examining the current system.</p><Action href="https://github.com/Vishn-AI/VishnAI" primary>Inspect the engineering repository</Action></div></section>
 </div>;
}

export function ContactAnatomy(){
 return <div className="an-page an-contact"><header className="an-page-hero an-wrap"><Eyebrow>VISHN / CONTACT</Eyebrow><h1>Correspond with Vishn.</h1><p className="an-hero-deck">Research questions, technical correspondence and collaboration enquiries.</p></header>
  <section className="an-wrap an-contact-list"><article><div><h2>Research and technical discussion</h2><p>Questions about methods, source code, reproducibility and technical work.</p></div><Action href="https://github.com/Vishn-AI/VishnAI/issues">Open GitHub discussions</Action></article><article><div><h2>Community</h2><p>General discussion and updates from the research community.</p></div><Action href="https://discord.gg/g2ZrucgvT">Join the community</Action></article></section>
 </div>;
}

export function GeneralIntelligenceAnatomy(){
 return <div className="an-page an-programme"><header className="an-page-hero an-wrap"><Eyebrow>VISHN / RESEARCH PROGRAMME</Eyebrow><h1>General intelligence: mechanisms and evaluation.</h1><p className="an-hero-deck">A programme for studying the capabilities that allow a system to learn, reason and adapt across unfamiliar problems.</p><p className="an-hero-copy">The programme brings representation, memory, learning, planning and scientific inquiry into a shared research framework. Its purpose is to make progress measurable through explicit tasks, comparisons and retained evidence.</p></header>
  <section className="an-wrap an-programme-intro"><Eyebrow>RESEARCH SCOPE</Eyebrow><h2>Capabilities must be studied together—and tested separately.</h2><p>General intelligence is not established by a single benchmark or an impressive demonstration. Research requires a portfolio of tasks that examine transfer, retention, abstraction, planning, tool use and adaptation under changed conditions.</p></section>
  <section className="an-programme-list"><div className="an-wrap"><Eyebrow>CAPABILITIES UNDER STUDY</Eyebrow>{[['Representation','Constructing and updating structured accounts of unfamiliar environments.'],['Reasoning','Drawing valid conclusions, comparing explanations and identifying uncertainty.'],['Learning','Acquiring procedures from experience and testing whether they transfer.'],['Memory','Retaining relevant information with source, time and revision history.'],['Planning','Selecting actions over extended tasks while tracking dependencies and constraints.'],['Scientific inquiry','Forming hypotheses, designing discriminating experiments and revising conclusions.']].map(([t,c],i)=><article key={t}><span>0{i+1}</span><div><h2>{t}</h2><p>{c}</p></div></article>)}</div></section>
  <section className="an-wrap an-programme-end"><h2>Evaluation is the measure of progress.</h2><p>Each capability needs explicit baselines, held-out tasks, resource accounting and failure analysis. Results should remain traceable to the protocol and implementation that produced them.</p><Action href="/research">Explore current research</Action></section>
 </div>;
}
