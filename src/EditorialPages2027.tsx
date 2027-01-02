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
   <h1>Research and engineering for intelligent systems.</h1>
   <p className="ar-lede">Vishn is an independent research initiative working across mathematics, computation and the design of intelligent systems.</p>
   <div className="ar-actions"><Action href="/research" primary>Explore our research</Action><Action href="/systems">Explore our systems</Action></div>
  </header>
  <figure className="ar-home-visual ar-wrap"><img src="/editorial/intelligence-field.svg" alt="A collage of classical sculpture, architectural forms, botanical structures and geometric study." /></figure>

  <section className="ar-home-purpose">
   <div className="ar-wrap ar-purpose-inner">
    <Eyebrow>THE QUESTION</Eyebrow>
    <div><h2>The research connects several disciplines.</h2><p>The programme brings together questions from mathematics, computer science and the study of complex systems. Its central concerns are representation, reasoning, memory, learning and the relation between a decision and the action that follows.</p></div>
   </div>
  </section>

  <section className="ar-wrap ar-home-research">
   <div className="ar-section-heading"><div><Eyebrow>SELECTED RESEARCH</Eyebrow><h2>Current publications and technical studies.</h2></div><p>Our current publications examine decision validity, evidence revision and the dependence between apparently separate sources.</p></div>
   <PublicationGrid/>
   <div className="ar-section-end"><Action href="/research">View all research</Action></div>
  </section>

  <section className="ar-home-directions">
   <div className="ar-wrap">
    <Eyebrow>RESEARCH AND ENGINEERING</Eyebrow>
    <div className="ar-direction-list">
     <article><span>01</span><div><h2>Mathematical research.</h2><p>We formulate precise questions, state assumptions and use formal analysis or controlled experiments to examine them.</p><Action href="/research">Research at Vishn</Action></div></article>
     <article><span>02</span><div><h2>Computational engineering.</h2><p>We implement selected ideas in software, with explicit state, defined interfaces and testable behaviour.</p><Action href="/systems">Systems at Vishn</Action></div></article>
    </div>
   </div>
  </section>
 </div>;
}

export function ResearchPage2027(){
 return <div className="ar-page ar-research">
  <header className="ar-page-hero ar-wrap">
   <Eyebrow>VISHN / RESEARCH</Eyebrow>
   <h1>Research in representation, evidence, learning and action.</h1>
   <p className="ar-lede">The programme examines how intelligent systems form internal models, reason from information, acquire reusable methods and act under changing conditions.</p>
   <p className="ar-intro">We use mathematical analysis, executable models and controlled experiments. Each publication describes its assumptions, method, findings and open questions.</p>
  </header>

  <section className="ar-research-areas">
   <div className="ar-wrap">
    <div className="ar-section-heading"><div><Eyebrow>AREAS OF RESEARCH</Eyebrow><h2>Four lines of inquiry.</h2></div><p>The areas overlap. A system's reasoning depends on its representations; learning depends on what it remembers; action depends on the quality of the model behind a decision.</p></div>
    <AreaList/>
   </div>
  </section>

  <section className="ar-wrap ar-publications">
   <div className="ar-section-heading"><div><Eyebrow>PUBLICATIONS</Eyebrow><h2>Research papers and technical studies.</h2></div><p>The current publications examine decision validity, delayed evidence correction and source dependence. Each study addresses a defined mechanism.</p></div>
   <PublicationGrid/>
  </section>

  <section className="ar-research-method">
   <div className="ar-wrap">
    <Eyebrow>METHOD</Eyebrow>
    <h2>Methods and evidence.</h2>
    <p>A proof establishes a result within its assumptions. A simulation reports behaviour under its model and inputs. An implementation record describes the software that exists. These forms of evidence answer different questions and are reported separately.</p>
    <Action href="/policy">Read our research principles</Action>
   </div>
  </section>
 </div>;
}

export function CompanyPage2027(){
 return <div className="ar-page ar-company">
  <header className="ar-page-hero ar-wrap">
   <Eyebrow>VISHN / COMPANY</Eyebrow>
   <h1>An independent research and engineering initiative.</h1>
   <p className="ar-lede">Research across mathematics, computation and intelligent systems.</p>
   <p className="ar-intro">Our current work examines how evidence, authority and operational state affect a decision. We formalise specific conditions, implement bounded mechanisms and test them against counterexamples. The publications describe the scope of each result.</p>
  </header>
  <section className="ar-company-purpose">
   <div className="ar-wrap">
    <Eyebrow>OUR PURPOSE</Eyebrow>
    <h2>Develop ideas into mechanisms that can be evaluated.</h2>
    <p>A decision depends on information, permissions and the state of the environment. Our current engineering work examines how these elements can be represented and checked, particularly when information changes or several reports share the same origin.</p>
    <p>Research proposals, implementations and evaluated capabilities are identified separately in our public records.</p>
   </div>
  </section>
  <section className="ar-company-method">
   <div className="ar-wrap">
    <Eyebrow>HOW WE WORK</Eyebrow>
    <h2>Research, implementation and evaluation.</h2>
    <div className="ar-three-columns">
     <article><span>01</span><h3>Research</h3><p>Review the relevant literature, state assumptions and identify competing explanations.</p></article>
     <article><span>02</span><h3>Engineering</h3><p>Build a bounded implementation with explicit state, defined interfaces and inspectable records.</p></article>
     <article><span>03</span><h3>Evaluation</h3><p>Compare with relevant baselines, test held-out conditions and report positive, negative and inconclusive results.</p></article>
    </div>
   </div>
  </section>
  <section className="ar-company-record ar-wrap">
   <Eyebrow>PUBLIC RECORD</Eyebrow>
   <h2>Research and engineering records.</h2>
   <p>The publications, technical records and source repositories document the questions, implementations and evaluations produced by the programme.</p>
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
   <h1>Principles for research and engineering.</h1>
   <p className="ar-lede">The standards used in research design, software development, evaluation and public communication.</p>
   <p className="ar-intro">These principles apply to research design, implementation, evaluation, publication and correction.</p>
  </header>
  <section className="ar-policy-intro">
   <div className="ar-wrap"><h2>Claims follow the evidence. Actions follow explicit permission.</h2><p>A published result must follow from its method. An external action must remain within the permission granted for it.</p></div>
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
   <h1>The current engineering programme.</h1>
   <p className="ar-lede">VishnAI develops the independent core. VishnOps applies selected capabilities to bounded business investigations.</p>
   <p className="ar-intro">The current implementation combines structured decision logic, registered specialist workflows, persistent operational state and evidence checks. The public product supports read-only investigations and review-ready outputs. Live business-system integrations and unattended external actions remain outside the present release.</p>
  </header>
  <section className="ar-system-foundations">
   <div className="ar-wrap"><Eyebrow>ENGINEERING FOUNDATIONS</Eyebrow><h2>The current implementation.</h2>
    <div className="ar-system-list">{systemParts.map(([number,title,copy])=><article key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
   </div>
  </section>
  <section className="ar-wrap ar-system-cycle">
   <Eyebrow>OPERATING MODEL</Eyebrow><h2>From observation to a checked result.</h2>
   <ol>{[['Observe','Collect relevant state and preserve its source.'],['Interpret','Resolve context and compare explanations.'],['Plan','Choose bounded work with explicit preconditions.'],['Execute','Act only within granted authority.'],['Verify','Check the resulting state independently.'],['Evaluate','Compare the outcome with the stated objective.']].map(([title,copy],index)=><li key={title}><span>0{index+1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
  </section>
  <section className="ar-system-end"><div className="ar-wrap"><h2>Current operating limits.</h2><p>The present runtime can resume bounded work while its host or scheduled runner is active. It does not independently operate a company, acquire customers, deploy its own releases or modify its safeguards.</p><Action href="https://github.com/Vishn-AI/VishnAI" primary>Inspect the engineering repository</Action></div></section>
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
