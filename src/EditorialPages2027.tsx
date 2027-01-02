import React from 'react';

type LinkProps = { href: string; children: React.ReactNode; primary?: boolean };
const ArrowMark = () => <span className="ar-arrow" aria-hidden="true"><svg viewBox="0 0 18 14"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/><path d="M1 4v6" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/></svg></span>;
const Eyebrow = ({children}:{children:React.ReactNode}) => <p className="ar-eyebrow">{children}</p>;
const Action = ({href,children,primary=false}:LinkProps) => <a className={primary?'ar-action ar-action-primary':'ar-action'} href={href} target={href.startsWith('http')?'_blank':undefined} rel={href.startsWith('http')?'noreferrer':undefined}>{children}<ArrowMark/></a>;

type Paper = {category:string; title:string; summary:string; date:string; href:string; image:string; alt:string};
const papers:Paper[] = [
 {category:'FORMAL ANALYSIS',title:'The validation-to-effect gap in delegated action',summary:'A formal account of what must still be true when an operation takes effect—not merely when it was approved.',date:'30 DECEMBER 2026',href:'/research/decision-validity',image:'/editorial/research-decision-validity.svg',alt:'A formal structure connects a sequence of changing states.'},
 {category:'CONTROLLED SIMULATION',title:'Evidence-bound decisions under delayed correction',summary:'A controlled study of how delayed corrections alter the evidence behind an operational decision.',date:'24 DECEMBER 2026',href:'/research/evidence-bound-decisions',image:'/editorial/research-evidence-revision.svg',alt:'A sequence of evidence records changes as new information arrives.'},
 {category:'SYNTHETIC STUDY',title:'When many reports are only one source',summary:'An examination of how shared origins change the weight that can reasonably be given to multiple reports.',date:'23 DECEMBER 2026',href:'/research/correlated-evidence',image:'/editorial/research-source-dependence.svg',alt:'Several reports trace back to a shared underlying source.'}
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
   <h1>Beyond the answer: the foundations of intelligence that can reason, learn and act.</h1>
   <p className="ar-lede">Vishn is an independent research initiative studying how intelligent systems represent the world, form and revise beliefs, learn reusable methods and act under changing conditions.</p>
   <div className="ar-actions"><Action href="/research" primary>Explore our research</Action><Action href="/systems">Explore our systems</Action></div>
  </header>
  <figure className="ar-home-visual ar-wrap"><img src="/editorial/intelligence-field.svg" alt="A collage of classical sculpture, architectural forms, botanical structures and geometric study." /></figure>

  <section className="ar-home-purpose">
   <div className="ar-wrap ar-purpose-inner">
    <Eyebrow>THE QUESTION</Eyebrow>
    <div><h2>Intelligence is more than producing a plausible answer.</h2><p>It must maintain a useful account of the world, distinguish observation from inference, revise conclusions when the evidence changes, and establish whether an action had the intended effect. These are connected problems. We study the mechanisms that make them tractable.</p></div>
   </div>
  </section>

  <section className="ar-wrap ar-home-research">
   <div className="ar-section-heading"><div><Eyebrow>SELECTED RESEARCH</Eyebrow><h2>The questions are specific. The evidence is available to inspect.</h2></div><p>Our current publications examine decision validity, evidence revision and the dependence between apparently separate sources.</p></div>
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
   <h1>How can an intelligent system know, learn and act reliably?</h1>
   <p className="ar-lede">We study the mechanisms behind representation, reasoning, memory, learning and action—and the conditions under which each can be trusted.</p>
   <p className="ar-intro">Our work moves between mathematical analysis, executable models and controlled experiments. Each paper sets out its assumptions, methods, results and unresolved questions.</p>
  </header>

  <section className="ar-research-areas">
   <div className="ar-wrap">
    <div className="ar-section-heading"><div><Eyebrow>AREAS OF RESEARCH</Eyebrow><h2>Four connected problems.</h2></div><p>These areas organise the programme. They are not independent: reasoning depends on representation, learning depends on evidence, and action depends on a valid account of the world.</p></div>
    <AreaList/>
   </div>
  </section>

  <section className="ar-wrap ar-publications">
   <div className="ar-section-heading"><div><Eyebrow>PUBLICATIONS</Eyebrow><h2>Current research.</h2></div><p>These studies examine evidence, decision-making and the conditions that make an action valid. Each addresses a distinct mechanism; none is presented as a general solution.</p></div>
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
   <h1>Build toward more general intelligence by solving concrete problems.</h1>
   <p className="ar-lede">An independent research initiative developing the mathematical and computational foundations of intelligent systems.</p>
   <p className="ar-intro">Our long-term objective is increasingly general machine intelligence, including the foundations needed for systems of far greater capability. We have not built superintelligence. Our current work is narrower: preserve the evidence behind a decision as the world changes, detect when its justification expires, and verify what happened after an action.</p>
  </header>
  <figure className="ar-company-visual ar-wrap"><img src="/editorial/research-program-induction.svg" alt="An editorial plate examining a mathematical structure and its relationships." /></figure>
  <section className="ar-company-purpose">
   <div className="ar-wrap">
    <Eyebrow>OUR PURPOSE</Eyebrow>
    <h2>Make progress by turning difficult questions into testable capabilities.</h2>
    <p>We study how an intelligent system represents changing state, preserves provenance, distinguishes independent evidence from repeated reports, and checks that the grounds for an action still hold when it takes effect. These are small problems compared with general intelligence. They are concrete enough to formalise, implement and test.</p>
    <p>Superintelligence is a research direction, not a product claim. We will describe a capability as established only when an implementation and an independent evaluation support that description.</p>
   </div>
  </section>
  <section className="ar-company-method">
   <div className="ar-wrap">
    <Eyebrow>HOW WE WORK</Eyebrow>
    <h2>Ask a precise question. Build the mechanism. Try to break it.</h2>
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
 ['01','VishnAI · independent core','A model-free runtime for structured operational reasoning, specialist orchestration, persistent memory, permission checks and evidence-backed verification. It is a bounded deterministic system, not a general language model.'],
 ['02','VishnOps · public product','Read-only business investigations over public website information and user-supplied operational records, including receivables, freight disputes and order exceptions. It produces reports and human-review drafts; live business-system integrations and autonomous external writes are not established.'],
 ['03','Continuous operation','Local schedulers and the private research runtime can resume bounded work while their host or scheduled runner is active. A running loop is not unrestricted autonomy: budgets, task scopes, approvals and stop conditions remain explicit.'],
 ['04','Decision validity','The core can bind an operation to evidence versions, authority, policy, preconditions, scope and expiry. The product is beginning to enforce fresh revalidation at opted-in external-effect boundaries; this is not yet a universal guarantee across every connector.']
];

export function SystemsPage2027(){
 return <div className="ar-page ar-systems">
  <header className="ar-page-hero ar-wrap">
   <Eyebrow>VISHN / SYSTEMS</Eyebrow>
   <h1>A narrow intelligence foundation, with explicit limits.</h1>
   <p className="ar-lede">VishnAI develops the independent core. VishnOps applies it to bounded business operations.</p>
   <p className="ar-intro">The present system is not a general-purpose autonomous agent. It combines model-free reasoning over structured records, registered specialist workflows, persistent operational state and evidence-backed verification. Its current commercial workflows are read-only investigations and draft outputs; external actions still require human approval.</p>
  </header>
  <section className="ar-system-foundations">
   <div className="ar-wrap"><Eyebrow>ENGINEERING FOUNDATIONS</Eyebrow><h2>What exists today—and what it does not establish.</h2>
    <div className="ar-system-list">{systemParts.map(([number,title,copy])=><article key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
   </div>
  </section>
  <section className="ar-wrap ar-system-cycle">
   <Eyebrow>OPERATING MODEL</Eyebrow><h2>From observation to a checked result.</h2>
   <ol>{[['Observe','Collect relevant state and preserve its source.'],['Interpret','Resolve context and compare explanations.'],['Plan','Choose bounded work with explicit preconditions.'],['Execute','Act only within granted authority.'],['Verify','Check the resulting state independently.'],['Evaluate','Compare the outcome with the stated objective.']].map(([title,copy],index)=><li key={title}><span>0{index+1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
  </section>
  <section className="ar-system-end"><div className="ar-wrap"><h2>A running process is not the same as a capable intelligence.</h2><p>The next milestone is a repeatable, independently evaluated capability on a real operational problem, followed by evidence that it transfers beyond the initial cases. The current foundation does not independently manage a company, acquire customers, deploy its own releases or improve itself without bounds.</p><Action href="https://github.com/Vishn-AI/VishnAI" primary>Inspect the engineering repository</Action></div></section>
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
