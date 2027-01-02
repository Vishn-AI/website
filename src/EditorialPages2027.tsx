import React from 'react';

type LinkProps = { href: string; children: React.ReactNode; primary?: boolean };
const ArrowMark = () => <span className="ar-arrow" aria-hidden="true"><svg viewBox="0 0 18 14"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/><path d="M1 4v6" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/></svg></span>;
const Eyebrow = ({children}:{children:React.ReactNode}) => <p className="ar-eyebrow">{children}</p>;
const Action = ({href,children,primary=false}:LinkProps) => <a className={primary?'ar-action ar-action-primary':'ar-action'} href={href} target={href.startsWith('http')?'_blank':undefined} rel={href.startsWith('http')?'noreferrer':undefined}>{children}<ArrowMark/></a>;

type Paper = {category:string; title:string; summary:string; date:string; href:string; image:string; alt:string};
const papers:Paper[] = [
 {category:'FORMAL ANALYSIS',title:'The validation-to-effect gap in delegated action',summary:'A formal model of the interval between validating an operation and its effect, and of the conditions a target must enforce when the operation commits.',date:'30 DECEMBER 2026',href:'/research/decision-validity',image:'/editorial/decision-boundary.svg',alt:'A curved trajectory crosses a dark grid through four highlighted states.'},
 {category:'CONTROLLED SIMULATION',title:'Evidence-bound decisions under delayed correction',summary:'A synthetic evaluation of decisions made from records that arrive late, conflict with earlier observations or are later corrected.',date:'24 DECEMBER 2026',href:'/research/evidence-bound-decisions',image:'/editorial/evidence-revision.svg',alt:'A rising curve crosses a gridded landscape of changing contours.'},
 {category:'SYNTHETIC STUDY',title:'When many reports are only one source',summary:'A study of shared origins in apparently independent reports, and of how source dependence changes the strength of aggregated evidence.',date:'23 DECEMBER 2026',href:'/research/correlated-evidence',image:'/editorial/source-dependence.svg',alt:'A continuous wave crosses a two-tone field of intersecting geometric arcs.'}
];

const areas = [
 {number:'01',title:'Representation and reasoning',copy:'How a system forms a model of its environment, preserves the relations that matter and recognises when its assumptions no longer hold.'},
 {number:'02',title:'Evidence and memory',copy:'How information retains its source, authority, timing and uncertainty—and how conclusions should change when the record changes.'},
 {number:'03',title:'Learning and generalisation',copy:'How experience becomes a reusable method, and how to distinguish transfer to unfamiliar problems from familiarity with examples.'},
 {number:'04',title:'Agency and control',copy:'What must remain true when a decision becomes an external action, and how the resulting state can be established.'}
];

function PublicationGrid({items= papers}:{items?:Paper[]}) {
 return <div className="ar-publication-grid">{items.map(paper=><article className="ar-publication" key={paper.href}>
  <a className="ar-publication-image" href={paper.href}><img src={paper.image} alt={paper.alt} loading="lazy"/></a>
  <div className="ar-publication-meta"><span>{paper.category}</span><time>{paper.date}</time></div>
  <h3><a href={paper.href}>{paper.title}</a></h3>
  <p>{paper.summary}</p>
  <Action href={paper.href}>Read the research</Action>
 </article>)}</div>;
}

function AreaList(){return <div className="ar-area-list">{areas.map(area=><article key={area.number}>
 <span className="ar-area-number">{area.number}</span><h3>{area.title}</h3><p>{area.copy}</p>
 </article>)}</div>}

export function HomePage2027(){
 return <div className="ar-page ar-home">
  <header className="ar-home-hero ar-wrap">
   <Eyebrow>VISHN / RESEARCH AND ENGINEERING</Eyebrow>
   <h1>An answer is only useful if it still holds when the world changes.</h1>
   <p className="ar-lede">Vishn studies the mathematical and computational foundations of intelligent systems: how they represent a changing world, reason from evidence, acquire reusable methods and act with verifiable results.</p>
   <div className="ar-actions"><Action href="/research" primary>Explore our research</Action><Action href="/systems">Explore our systems</Action></div>
  </header>
  <figure className="ar-home-visual ar-wrap"><img src="/editorial/intelligence-field.svg" alt="A collage of classical sculpture, architectural forms, botanical structures and geometric study." /></figure>

  <section className="ar-home-purpose">
   <div className="ar-wrap ar-purpose-inner">
    <Eyebrow>THE QUESTION</Eyebrow>
    <div><h2>What makes intelligence dependable beyond a single answer?</h2><p>A system must do more than produce a plausible response. It must keep track of what it knows, revise its conclusions when evidence changes, carry methods into unfamiliar situations and establish whether its actions had the intended effect.</p></div>
   </div>
  </section>

  <section className="ar-wrap ar-home-research">
   <div className="ar-section-heading"><div><Eyebrow>SELECTED RESEARCH</Eyebrow><h2>Questions made precise. Results open to examination.</h2></div><p>Our current publications examine decision validity, evidence revision and the dependence between apparently separate sources.</p></div>
   <PublicationGrid/>
   <div className="ar-section-end"><Action href="/research">View all research</Action></div>
  </section>

  <section className="ar-home-directions">
   <div className="ar-wrap">
    <Eyebrow>RESEARCH AND ENGINEERING</Eyebrow>
    <div className="ar-direction-list">
     <article><span>01</span><div><h2>Understand the mechanisms.</h2><p>We formulate research questions, develop mathematical models and test specific claims through controlled experiments.</p><Action href="/research">Research at Vishn</Action></div></article>
     <article><span>02</span><div><h2>Build systems that can be examined.</h2><p>We develop computational systems around explicit state, bounded execution, evidence records and independent verification.</p><Action href="/systems">Systems at Vishn</Action></div></article>
    </div>
   </div>
  </section>
 </div>;
}

export function ResearchPage2027(){
 return <div className="ar-page ar-research">
  <header className="ar-page-hero ar-wrap">
   <Eyebrow>VISHN / RESEARCH</Eyebrow>
   <h1>Research into the mechanisms of intelligence.</h1>
   <p className="ar-lede">We investigate how intelligent systems represent the world, reason from evidence, learn beyond experience and act under changing conditions.</p>
   <p className="ar-intro">The work moves between mathematical analysis, computational models and controlled experiments. Each publication identifies the question, method, evidence and limits of its conclusions.</p>
  </header>

  <section className="ar-research-areas">
   <div className="ar-wrap">
    <div className="ar-section-heading"><div><Eyebrow>AREAS OF RESEARCH</Eyebrow><h2>Capabilities and their dependencies.</h2></div><p>These areas organise the programme. They are not independent: reasoning depends on representation, learning depends on evidence, and action depends on a valid account of the world.</p></div>
    <AreaList/>
   </div>
  </section>

  <section className="ar-wrap ar-publications">
   <div className="ar-section-heading"><div><Eyebrow>PUBLICATIONS</Eyebrow><h2>Research and working papers.</h2></div><p>Three current studies examine different parts of the same problem: how an intelligent system can know what to believe, when to revise it and when it is justified in acting.</p></div>
   <PublicationGrid/>
  </section>

  <section className="ar-research-method">
   <div className="ar-wrap">
    <Eyebrow>METHOD</Eyebrow>
    <h2>Different methods establish different things.</h2>
    <p>A formal argument establishes what follows from stated assumptions. A simulation describes behaviour within a specified generator. An implementation record documents what has been built. We keep those forms of evidence distinct and publish the limits alongside the result.</p>
    <Action href="/policy">Read our research principles</Action>
   </div>
  </section>
 </div>;
}

export function CompanyPage2027(){
 return <div className="ar-page ar-company">
  <header className="ar-page-hero ar-wrap">
   <Eyebrow>VISHN / COMPANY</Eyebrow>
   <h1>An independent research initiative.</h1>
   <p className="ar-lede">Developing the mathematical and computational foundations of intelligent systems.</p>
   <p className="ar-intro">Vishn brings together questions from mathematics, computer science and experimental engineering to study how intelligent systems work—and how their capabilities can be examined.</p>
  </header>
  <figure className="ar-company-visual ar-wrap"><img src="/editorial/clouds.svg" alt="A quiet study of cloud forms in a warm, muted sky." /></figure>
  <section className="ar-company-purpose">
   <div className="ar-wrap">
    <Eyebrow>OUR PURPOSE</Eyebrow>
    <h2>Understand intelligence at the level of its mechanisms.</h2>
    <p>We investigate how a system forms an account of the world, updates that account as evidence changes, acquires methods that transfer and acts in ways that remain accountable to the conditions behind its decisions.</p>
    <p>Mathematical statements, executable systems and experiments each have a place in the programme. Each is judged by the evidence appropriate to it.</p>
   </div>
  </section>
  <section className="ar-company-method">
   <div className="ar-wrap">
    <Eyebrow>HOW WE WORK</Eyebrow>
    <h2>Research, engineering and evaluation.</h2>
    <div className="ar-three-columns">
     <article><span>01</span><h3>Research</h3><p>Formulate questions, examine prior work, identify assumptions and develop models that make the problem precise.</p></article>
     <article><span>02</span><h3>Engineering</h3><p>Build computational systems whose state, interfaces and behaviour can be inspected.</p></article>
     <article><span>03</span><h3>Evaluation</h3><p>Compare against meaningful baselines, test under changed conditions and report failures alongside successful results.</p></article>
    </div>
   </div>
  </section>
  <section className="ar-company-record ar-wrap">
   <Eyebrow>PUBLIC RECORD</Eyebrow>
   <h2>The work should be open to examination.</h2>
   <p>Research papers, technical records and source repositories provide the material needed to inspect what has been proposed, implemented and evaluated.</p>
   <div className="ar-actions"><Action href="/research" primary>Explore the research</Action><Action href="https://github.com/Vishn-AI/VishnAI">Engineering repository</Action></div>
  </section>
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
 return <div className="ar-page ar-policy">
  <header className="ar-page-hero ar-wrap">
   <Eyebrow>VISHN / PRINCIPLES</Eyebrow>
   <h1>Research must withstand examination.</h1>
   <p className="ar-lede">The standards that govern the questions we ask, the systems we build and the conclusions we publish.</p>
   <p className="ar-intro">These principles apply to research design, implementation, evaluation, publication and correction.</p>
  </header>
  <section className="ar-policy-intro">
   <div className="ar-wrap"><h2>Evidence governs the claim. Authority governs the action.</h2><p>A result should be no broader than the method that supports it. An action should be no broader than the authority that permits it. Both requirements apply throughout the work.</p></div>
  </section>
  <section className="ar-wrap ar-policy-list">
   <Eyebrow>THE PRINCIPLES</Eyebrow>
   {principles.map(([number,title,copy])=><article key={number}><span>{number}</span><div><h2>{title}</h2><p>{copy}</p></div></article>)}
  </section>
  <section className="ar-policy-end"><div className="ar-wrap"><h2>Corrections belong in the record.</h2><p>Questions about methods, reproducibility or material errors can be raised through the public research repository.</p><Action href="https://github.com/Vishn-AI/VishnAI/issues" primary>Open a research discussion</Action></div></section>
 </div>;
}

const systemParts=[
 ['01','Persistent state','Objectives, evidence, work items and execution history must survive sessions and restarts. Recovery must preserve the distinction between a completed operation and an uncertain one.'],
 ['02','Research execution','An experiment needs a versioned protocol, controlled inputs, bounded execution, retained outputs and a reproducible record of what ran.'],
 ['03','Evidence and memory','Information retains source identity, valid time, receipt time, revision history and uncertainty. Relevance alone does not establish truth.'],
 ['04','Verification and control','Independent checks establish the resulting state. External actions require explicit authority, scoped permissions, safe stopping and a recovery path.']
];

export function SystemsPage2027(){
 return <div className="ar-page ar-systems">
  <header className="ar-page-hero ar-wrap">
   <Eyebrow>VISHN / SYSTEMS</Eyebrow>
   <h1>Systems that carry decisions into action.</h1>
   <p className="ar-lede">The engineering foundations for persistent research, controlled execution and verifiable outcomes.</p>
   <p className="ar-intro">A capable system must preserve the context behind its decisions, make its actions inspectable and establish what happened after execution.</p>
  </header>
  <section className="ar-system-foundations">
   <div className="ar-wrap"><Eyebrow>ENGINEERING FOUNDATIONS</Eyebrow><h2>Four requirements shape the architecture.</h2>
    <div className="ar-system-list">{systemParts.map(([number,title,copy])=><article key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
   </div>
  </section>
  <section className="ar-wrap ar-system-cycle">
   <Eyebrow>OPERATING MODEL</Eyebrow><h2>From observation to evaluation.</h2>
   <ol>{[['Observe','Collect relevant state and preserve its source.'],['Interpret','Resolve context and compare explanations.'],['Plan','Choose bounded work with explicit preconditions.'],['Execute','Act only within granted authority.'],['Verify','Check the resulting state independently.'],['Evaluate','Compare the outcome with the stated objective.']].map(([title,copy],index)=><li key={title}><span>0{index+1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
  </section>
  <section className="ar-system-end"><div className="ar-wrap"><h2>Implementation is measured by what can be demonstrated.</h2><p>Source code, tests and engineering records provide the basis for examining the current system.</p><Action href="https://github.com/Vishn-AI/VishnAI" primary>Inspect the engineering repository</Action></div></section>
 </div>;
}

export function ContactPage2027(){
 return <div className="ar-page ar-contact">
  <header className="ar-page-hero ar-wrap"><Eyebrow>VISHN / CONTACT</Eyebrow><h1>Correspond with Vishn.</h1><p className="ar-lede">Research questions, technical correspondence and collaboration enquiries.</p></header>
  <section className="ar-contact-list ar-wrap">
   <article><div><Eyebrow>RESEARCH AND ENGINEERING</Eyebrow><h2>Discuss the work.</h2><p>Questions about methods, source code, reproducibility and technical research.</p></div><Action href="https://github.com/Vishn-AI/VishnAI/issues">Open GitHub discussions</Action></article>
   <article><div><Eyebrow>COMMUNITY</Eyebrow><h2>Join the conversation.</h2><p>General discussion with the Vishn community.</p></div><Action href="https://discord.gg/g2ZrucgvT">Visit Discord</Action></article>
  </section>
 </div>;
}
