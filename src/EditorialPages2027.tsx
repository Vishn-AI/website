import React from 'react';

const Arrow = () => <span aria-hidden="true">↗</span>;
const Eyebrow = ({children}:{children:React.ReactNode}) => <p className="a27-eyebrow">{children}</p>;

const papers = [
 {number:'01', area:'AGENCY & CONTROL', kind:'FORMAL ANALYSIS', title:'The validation-to-effect gap in delegated action', summary:'A formal account of the interval between approving an operation and the moment it takes effect. The paper defines the conditions a target must enforce at commit time, and separates that guarantee from idempotency and outcome verification.', status:'Formal model · confirmatory implementation pending', href:'/research/decision-validity', image:'/artwork/editorial-decision.svg', alt:'A classical stone threshold framed by bronze arches and botanical forms.'},
 {number:'02', area:'EVIDENCE & MEMORY', kind:'CONTROLLED SIMULATION', title:'Evidence-bound decisions under delayed correction', summary:'A controlled study of records that arrive late, conflict with earlier observations or are later corrected. It compares the cost of false authorisation with the cost of blocking decisions that the evidence no longer supports.', status:'Synthetic evaluation · findings limited to the declared generator', href:'/research/evidence-bound-decisions', image:'/artwork/editorial-evidence.svg', alt:'Layered archival sheets with ink marks and a copper seal.'},
 {number:'03', area:'SOURCE DEPENDENCE', kind:'SYNTHETIC STUDY', title:'When many reports are only one source', summary:'A study of false corroboration when several reports descend from the same origin. It compares flat aggregation with provenance-aware grouping under controlled source dependence.', status:'Synthetic study · 100 seeds · 300,000 generated cases', href:'/research/correlated-evidence', image:'/artwork/editorial-sources.svg', alt:'Layered folios and branching botanical forms converging around a copper seal.'}
];

const areas = [
 {n:'01',title:'Representation and reasoning',copy:'How a system forms a useful model of its environment, preserves the relations that matter and recognises when its assumptions no longer hold.'},
 {n:'02',title:'Evidence and memory',copy:'How information retains its source, authority, timing and uncertainty—and how conclusions should change when the record changes.'},
 {n:'03',title:'Learning and generalisation',copy:'How experience becomes a reusable method, and how to distinguish genuine transfer from familiarity with the examples.'},
 {n:'04',title:'Agency and control',copy:'What must remain true when a decision becomes an external action, and how the resulting state can be established.'}
];

export function HomePage2027(){
 return <div className="a27-home">
  <section className="a27-home-intro a27-wrap">
   <div className="a27-topline"><span>VISHN</span><span>INDEPENDENT RESEARCH IN INTELLIGENCE</span></div>
   <Eyebrow>MATHEMATICS · COMPUTATION · INTELLIGENCE</Eyebrow>
   <h1>The foundations of intelligence.</h1>
   <p className="a27-lede">An independent research initiative developing the mathematical and computational foundations of intelligent systems.</p>
   <div className="a27-actions"><a className="a27-button" href="/research">Explore our research <Arrow/></a><a className="a27-text-link" href="/company">About Vishn <Arrow/></a></div>
  </section>
  <figure className="a27-home-image a27-wrap-wide"><img src="/artwork/editorial-intelligence.svg" alt="A classical marble bust, an architectural column, botanical foliage and an astronomical field arranged as a paper collage."/></figure>
  <section className="a27-introduction a27-wrap">
   <div className="a27-section-label"><Eyebrow>THE QUESTION</Eyebrow></div>
   <div className="a27-intro-copy"><h2>What makes intelligence work?</h2><p>Intelligent systems must do more than produce an answer. They must represent a changing world, decide what evidence warrants belief, learn methods that survive new conditions and act without losing sight of the facts that justified the decision.</p><p>These abilities are studied across separate disciplines. Their most difficult problems often lie between them. Vishn studies those foundations together: as mathematical questions, computational mechanisms and systems whose behaviour can be examined.</p></div>
  </section>
  <section className="a27-featured a27-wrap">
   <div className="a27-section-heading"><div><Eyebrow>SELECTED RESEARCH</Eyebrow><h2>Three questions, examined in depth.</h2></div><a className="a27-text-link" href="/research">All research <Arrow/></a></div>
   <div className="a27-feature-grid">{papers.map(p=><article className="a27-feature-card" key={p.href}>
    <a href={p.href} className="a27-feature-image"><img src={p.image} alt={p.alt}/></a>
    <div className="a27-card-meta"><span>{p.kind}</span><span>{p.area}</span></div>
    <h3><a href={p.href}>{p.title}</a></h3><p>{p.summary}</p>
    <div className="a27-card-status">{p.status}</div><a className="a27-read-link" href={p.href}>Read the paper <Arrow/></a>
   </article>)}</div>
  </section>
  <section className="a27-areas">
   <div className="a27-wrap"><div className="a27-section-heading"><div><Eyebrow>RESEARCH AREAS</Eyebrow><h2>Four connected lines of inquiry.</h2></div><p>Each area addresses a distinct capability. Together, they describe the conditions under which a system can reason, learn and act in a world that does not stand still.</p></div>
    <div className="a27-area-list">{areas.map(a=><article key={a.n}><span>{a.n}</span><h3>{a.title}</h3><p>{a.copy}</p></article>)}</div>
   </div>
  </section>
  <section className="a27-method a27-wrap"><div><Eyebrow>HOW WE WORK</Eyebrow><h2>Questions first. Evidence at every step.</h2></div><div><p>We begin with a precise question and a review of the closest existing work. We state assumptions, define meaningful comparisons and decide what evidence could change our view. We publish methods, results and limitations together, so that the work can be examined and repeated.</p><a className="a27-text-link" href="/policy">Our research standard <Arrow/></a></div></section>
 </div>;
}

export function ResearchPage2027(){
 return <div className="a27-page a27-research">
  <header className="a27-page-head a27-wrap"><div className="a27-topline"><span>VISHN / RESEARCH</span><span>MATHEMATICS · COMPUTATION · INTELLIGENCE</span></div><Eyebrow>RESEARCH</Eyebrow><h1>Understanding the mechanisms of intelligence.</h1><p className="a27-lede">We study how intelligent systems represent the world, reason from evidence, learn beyond experience and act under changing conditions.</p><p className="a27-head-copy">Our research moves between formal analysis, computational models and controlled experiments. We make the question explicit, describe the method and state what the result does—and does not—establish.</p></header>
  <section className="a27-area-section a27-wrap"><div className="a27-section-heading"><div><Eyebrow>AREAS OF RESEARCH</Eyebrow><h2>Four connected foundations.</h2></div></div><div className="a27-area-list">{areas.map(a=><article key={a.n}><span>{a.n}</span><h3>{a.title}</h3><p>{a.copy}</p></article>)}</div></section>
  <section className="a27-publications"><div className="a27-wrap"><div className="a27-section-heading"><div><Eyebrow>PUBLICATIONS</Eyebrow><h2>Research papers</h2></div><p>Three current investigations. Each paper includes its question, assumptions, method, evidence and remaining work.</p></div><div className="a27-feature-grid">{papers.map(p=><article className="a27-feature-card" key={p.href}><a href={p.href} className="a27-feature-image"><img src={p.image} alt={p.alt}/></a><div className="a27-card-meta"><span>{p.kind}</span><span>{p.area}</span></div><h3><a href={p.href}>{p.title}</a></h3><p>{p.summary}</p><div className="a27-card-status">{p.status}</div><a className="a27-read-link" href={p.href}>Read the paper <Arrow/></a></article>)}</div></div></section>
  <section className="a27-reading-note a27-wrap"><Eyebrow>READING THE RESEARCH</Eyebrow><h2>Different methods establish different things.</h2><p>A formal argument establishes what follows from its assumptions. A simulation reports behaviour within a specified environment. An implementation record documents what has been built. We keep these forms of evidence distinct and make the limits of each visible.</p><a className="a27-text-link" href="/policy">Research and evaluation standard <Arrow/></a></section>
 </div>;
}

export function CompanyPage2027(){
 return <div className="a27-page a27-company">
  <header className="a27-page-head a27-wrap"><div className="a27-topline"><span>VISHN / COMPANY</span><span>INDEPENDENT RESEARCH AND ENGINEERING</span></div><Eyebrow>ABOUT VISHN</Eyebrow><h1>A research initiative devoted to the foundations of intelligence.</h1><p className="a27-lede">Vishn develops the mathematical and computational foundations needed to understand how intelligent systems represent, learn, reason and act.</p></header>
  <figure className="a27-wide-art"><img src="/artwork/editorial-institution.svg" alt="A classical stone building with arched openings, botanical forms and warm paper texture."/></figure>
  <section className="a27-prose-section a27-wrap"><h2>One question connects the work.</h2><div><p>How can a system build a useful account of the world, revise that account as evidence changes, acquire methods that transfer and act in ways that remain accountable to the conditions that justified them?</p><p>We approach this question through mathematics, computer science and experimental engineering. The work is organised around explicit research questions and systems that make their assumptions open to inspection.</p></div></section>
  <section className="a27-company-pillars"><div className="a27-wrap"><Eyebrow>THE WORK</Eyebrow><h2>Research, engineering and evaluation.</h2><div className="a27-pillar-grid"><article><span>01</span><h3>Research</h3><p>Study the problem, examine prior work, formulate hypotheses and define what would count as evidence.</p></article><article><span>02</span><h3>Engineering</h3><p>Build the smallest useful mechanism, preserve its state and make its behaviour observable.</p></article><article><span>03</span><h3>Evaluation</h3><p>Compare against meaningful baselines, test unfamiliar conditions and report failures as carefully as successes.</p></article></div></div></section>
  <section className="a27-prose-section a27-wrap"><h2>A public record of the work.</h2><div><p>Research papers, technical records and source repositories provide the material needed to inspect what has been proposed, implemented and evaluated. The status of each result is stated with the work itself.</p><p>Our aim is sustained progress: precise questions, careful experiments and systems whose capabilities can be understood from evidence.</p><a className="a27-text-link" href="/research">Explore the research <Arrow/></a></div></section>
 </div>;
}

const principles=[
 ['01','Research questions','Define the phenomenon, assumptions, scope and competing explanations before interpreting an outcome. State what observation would weaken or reject the claim.'],
 ['02','Prior work','Examine the closest literature and identify the precise contribution. Distinguish a new question, formalisation, implementation, empirical result and independent replication.'],
 ['03','Evidence and uncertainty','Keep conjecture, specification, implementation, evaluation and replication distinct. Preserve negative and inconclusive findings. Report uncertainty and missing evidence.'],
 ['04','Methods and reproducibility','Record source versions, dependencies, data provenance, inputs, seeds, configurations, analysis code and execution environment.'],
 ['05','Evaluation','Use relevant baselines and held-out conditions. Report denominators, uncertainty, failure modes and resource budgets. Synthetic performance is not production performance.'],
 ['06','Systems and external action','Technical access is not permission. Authority must be explicit, scoped, current and revocable. Consequential actions require approval and an inspectable outcome.'],
 ['07','Safety and privacy','Apply least privilege, bounded execution, safe stopping and recovery. Collect only information needed for a stated purpose. Protect credentials and confidential records.'],
 ['08','Communication and correction','Describe what is implemented, tested and still planned. Label synthetic data and conceptual illustrations. Correct material errors and preserve revision history.']
];
export function PolicyPage2027(){
 return <div className="a27-page a27-policy"><header className="a27-page-head a27-wrap"><div className="a27-topline"><span>VISHN / POLICY</span><span>RESEARCH INTEGRITY · SYSTEMS PRACTICE</span></div><Eyebrow>OUR STANDARD</Eyebrow><h1>How we conduct research.</h1><p className="a27-lede">The principles that guide how Vishn asks questions, builds systems, evaluates results and communicates its work.</p></header>
  <section className="a27-policy-intro a27-wrap"><h2>Evidence governs the claim. Authority governs the action.</h2><p>These principles apply from the first research question through implementation, evaluation, publication and revision. They are expressed in the methods and records accompanying each piece of work.</p></section>
  <section className="a27-policy-list a27-wrap"><Eyebrow>RESEARCH AND ENGINEERING PRINCIPLES</Eyebrow>{principles.map(([n,t,c])=><article key={n}><span>{n}</span><div><h2>{t}</h2><p>{c}</p></div></article>)}</section>
  <section className="a27-policy-end a27-wrap"><h2>Accountability is part of the method.</h2><p>Questions about methods, reproducibility and corrections belong in the public research record.</p><a className="a27-text-link" href="https://github.com/Vishn-AI/VishnAI/issues" target="_blank" rel="noreferrer">Open a research discussion <Arrow/></a></section>
 </div>;
}

const systemParts=[
 ['01','Persistent state','Objectives, work items, evidence and execution history must survive sessions and restarts. Recovery preserves the distinction between a completed operation and an uncertain one.'],
 ['02','Research execution','A declared experiment needs a versioned protocol, controlled inputs, bounded execution, retained outputs and a reproducible record of what ran.'],
 ['03','Evidence and memory','Information retains source identity, valid time, receipt time, revision history and uncertainty. Retrieval does not silently turn relevance into truth.'],
 ['04','Verification and control','Independent checks establish the resulting state. External actions require explicit authority, scoped permissions, safe stopping and a recovery path.']
];
export function SystemsPage2027(){
 return <div className="a27-page a27-systems"><header className="a27-page-head a27-wrap"><div className="a27-topline"><span>VISHN / SYSTEMS</span><span>ARCHITECTURE · ENGINEERING · EVALUATION</span></div><Eyebrow>ENGINEERING</Eyebrow><h1>Intelligence must persist beyond a single response.</h1><p className="a27-lede">We are building the computational foundations for systems that retain context, conduct work across time and verify the consequences of their actions.</p></header>
  <figure className="a27-wide-art a27-system-art"><img src="/artwork/editorial-decision.svg" alt="A stone architectural threshold with bronze arches and a botanical branch."/></figure>
  <section className="a27-system-intro a27-wrap"><h2>A system is more than its individual capabilities.</h2><p>Memory, planning, execution and verification must operate as one coherent process. The architecture makes each stage explicit, preserves the state between them and records the evidence needed to evaluate an outcome.</p></section>
  <section className="a27-system-components a27-wrap"><Eyebrow>ENGINEERING FOUNDATIONS</Eyebrow>{systemParts.map(([n,t,c])=><article key={n}><span>{n}</span><div><h2>{t}</h2><p>{c}</p></div></article>)}</section>
  <section className="a27-system-cycle"><div className="a27-wrap"><Eyebrow>OPERATING CYCLE</Eyebrow><h2>From observation to evaluation.</h2><div className="a27-cycle-grid">{[['Observe','Collect relevant state and preserve its source.'],['Interpret','Resolve context and compare explanations.'],['Plan','Choose bounded work with explicit preconditions.'],['Execute','Act within granted authority.'],['Verify','Check the resulting state independently.'],['Evaluate','Compare the outcome with the objective.']].map(([t,c],i)=><article key={t}><span>0{i+1}</span><h3>{t}</h3><p>{c}</p></article>)}</div></div></section>
  <section className="a27-system-end a27-wrap"><h2>Implementation is measured by what can be demonstrated.</h2><p>Source, tests and engineering records provide the basis for examining the current system and its limits.</p><a className="a27-text-link" href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Inspect the engineering repository <Arrow/></a></section>
 </div>;
}

export function ContactPage2027(){
 return <div className="a27-page a27-contact"><header className="a27-page-head a27-wrap"><div className="a27-topline"><span>VISHN / CONTACT</span><span>RESEARCH CORRESPONDENCE</span></div><Eyebrow>CONTACT</Eyebrow><h1>Correspond with Vishn.</h1><p className="a27-lede">For research questions, technical correspondence, collaboration proposals and general enquiries.</p></header><section className="a27-contact-links a27-wrap"><a href="https://github.com/Vishn-AI/VishnAI/issues" target="_blank" rel="noreferrer"><span>Research and technical discussion</span><Arrow/></a><a href="https://discord.gg/g2ZrucgvT" target="_blank" rel="noreferrer"><span>Community</span><Arrow/></a></section></div>;
}
