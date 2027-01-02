import React from 'react';

type LinkProps = { href: string; children: React.ReactNode; primary?: boolean };
const ArrowMark = () => <span className="ar-arrow" aria-hidden="true"><svg viewBox="0 0 18 14"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;
const Eyebrow = ({children}:{children:React.ReactNode}) => <p className="ar-eyebrow">{children}</p>;
const Action = ({href,children,primary=false}:LinkProps) => <a className={primary?'ar-action ar-action-primary':'ar-action'} href={href} target={href.startsWith('http')?'_blank':undefined} rel={href.startsWith('http')?'noreferrer':undefined}>{children}<ArrowMark/></a>;
const PageArt = ({src,alt}:{src:string;alt:string}) => <figure className="vh-page-art"><img src={src} alt={alt} loading="lazy" decoding="async"/></figure>;

export function CompanyPage2027(){
 return <div className="ar-page ar-company">
  <header className="ar-page-hero ar-wrap">
   <Eyebrow>VISHN / COMPANY</Eyebrow>
   <h1>Research and engineering for intelligent systems.</h1>
   <p className="ar-lede">Vishn is an independent company working across foundational research, computational engineering and the development of intelligent systems.</p>
  </header>
  <PageArt src="/artwork/editorial-institution.svg" alt="An architectural study of stone, light and classical form."/>
  <section className="ar-company-purpose">
   <div className="ar-wrap">
    <Eyebrow>OUR PURPOSE</Eyebrow>
    <h2>To turn difficult questions into working knowledge.</h2>
    <p>We investigate how intelligent systems represent information, reason, learn and act. The work moves between mathematical ideas, executable models and software. Each has a different role: theory gives us precise questions, experiments test behaviour, and engineering makes selected methods usable.</p>
    <p>Vishn is at an early stage. Our public records describe the research completed, the systems implemented and the capabilities still being developed.</p>
   </div>
  </section>
  <section className="ar-company-method">
   <div className="ar-wrap">
    <Eyebrow>HOW WE WORK</Eyebrow>
    <h2>One programme, three disciplines.</h2>
    <div className="ar-three-columns">
     <article><span>01</span><h3>Research</h3><p>Define the question, examine prior work and state the assumptions. Publish the method and the result, including limits and unresolved questions.</p></article>
     <article><span>02</span><h3>Engineering</h3><p>Translate selected ideas into software with explicit state, defined interfaces, persistent records and tests that can be repeated.</p></article>
     <article><span>03</span><h3>Evaluation</h3><p>Compare against relevant baselines, test conditions not used in development and report failures as carefully as successes.</p></article>
    </div>
   </div>
  </section>
  <section className="ar-company-record ar-wrap">
   <Eyebrow>PUBLIC RECORD</Eyebrow>
   <h2>Follow the work at its source.</h2>
   <p>Research publications and engineering repositories are open to inspection. They provide the underlying methods, source code and status of the work.</p>
   <div className="ar-actions"><Action href="/research" primary>Research publications</Action><Action href="https://github.com/Vishn-AI/VishnAI">Engineering repository</Action></div>
  </section>
 </div>;
}

const principles=[
 ['01','Research questions','State the question, assumptions and scope before interpreting an outcome. Identify what evidence would count against the claim.'],
 ['02','Prior work','Read the closest relevant work and identify the contribution precisely. A new formulation, implementation, evaluation and replication are different contributions.'],
 ['03','Evidence and uncertainty','Keep proposals, specifications, implementations, evaluations and replications distinct. Preserve negative, mixed and inconclusive findings.'],
 ['04','Methods and reproducibility','Record versions, dependencies, data provenance, inputs, seeds, configurations, analysis code and execution environment.'],
 ['05','Evaluation','Use relevant baselines and held-out conditions. Report denominators, uncertainty and failure modes. Results in simulation are not evidence of production performance.'],
 ['06','Authority and external action','Technical access does not grant permission. Authority must be explicit, scoped, current and revocable. Consequential actions require approval and an inspectable result.'],
 ['07','Safety and privacy','Use least privilege, bounded execution, safe stopping and recovery. Collect only information required for a stated purpose.'],
 ['08','Public communication','Describe what is implemented, tested and planned. Identify synthetic data and conceptual illustrations. Correct material errors and retain the revision history.']
];

export function PolicyPage2027(){
 return <div className="ar-page ar-policy">
  <header className="ar-page-hero ar-wrap">
   <Eyebrow>VISHN / PRINCIPLES</Eyebrow>
   <h1>Principles for research and engineering.</h1>
   <p className="ar-lede">The standards that guide our questions, methods, software and public claims.</p>
  </header>
  <PageArt src="/artwork/classical-study.svg" alt="An engraved-style study of a classical marble head and geometric construction."/>
  <section className="ar-policy-intro">
   <div className="ar-wrap"><h2>Evidence before claims. Permission before action.</h2><p>A result must follow from the method used to obtain it. A system must stay within the authority granted to it.</p></div>
  </section>
  <section className="ar-wrap ar-policy-list">
   <Eyebrow>THE PRINCIPLES</Eyebrow>
   {principles.map(([number,title,copy])=><article key={number}><span>{number}</span><div><h2>{title}</h2><p>{copy}</p></div></article>)}
  </section>
  <section className="ar-policy-end"><div className="ar-wrap"><h2>Corrections are part of the work.</h2><p>Questions about methods, reproducibility or material errors can be raised in the public research repository.</p><Action href="https://github.com/Vishn-AI/research/issues" primary>Discuss the research record</Action></div></section>
 </div>;
}

const systemParts=[
 ['01','Independent intelligence core','VishnAI contains the runtime for structured operational reasoning, specialist orchestration, persistent memory, permission checks and evidence-backed verification. Its current reasoning is bounded and deterministic; it is not a general language model.'],
 ['02','Applied investigations','The current public-facing work supports read-only investigations using public website information and records supplied by a user. It can prepare findings and review-ready reports. Live business-system integrations and autonomous external writes are not part of the present release.'],
 ['03','Persistent operation','Schedulers and the private research runtime can resume bounded tasks while their host or scheduled runner is active. Budgets, task scopes, approval requirements and stop conditions remain explicit.'],
 ['04','Decision validity','The core includes mechanisms for binding an operation to evidence versions, authority, policy, preconditions, scope and expiry. Fresh revalidation is being integrated at selected effect boundaries; it is not yet a universal guarantee across every connector.']
];

export function SystemsPage2027(){
 return <div className="ar-page ar-systems">
  <header className="ar-page-hero ar-wrap">
   <Eyebrow>VISHN / SYSTEMS</Eyebrow>
   <h1>The engineering programme.</h1>
   <p className="ar-lede">VishnAI is the independent intelligence core. Applied systems put selected capabilities to work on defined problems.</p>
   <p className="ar-intro">The current implementation combines structured decision logic, specialist workflows, persistent operational state and evidence checks. Its public release supports bounded investigations and review-ready outputs. Live business integrations and unattended external actions remain outside its present scope.</p>
  </header>
  <PageArt src="/artwork/home-evidence-still-life.svg" alt="An editorial still life of research folios, translucent panels and a brass instrument."/>
  <section className="ar-system-foundations">
   <div className="ar-wrap"><Eyebrow>ENGINEERING FOUNDATIONS</Eyebrow><h2>What exists today.</h2>
    <div className="ar-system-list">{systemParts.map(([number,title,copy])=><article key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
   </div>
  </section>
  <section className="ar-wrap ar-system-cycle">
   <Eyebrow>OPERATING MODEL</Eyebrow><h2>The path from a question to a result.</h2>
   <ol>{[['Observe','Gather the relevant state and retain its source.'],['Interpret','Resolve context and compare possible explanations.'],['Plan','Define the work, its preconditions and its limits.'],['Execute','Carry out only the steps within the granted authority.'],['Verify','Check the resulting state against the intended outcome.'],['Evaluate','Record what happened and what should change next.']].map(([title,copy],index)=><li key={title}><span>0{index+1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
  </section>
  <section className="ar-system-end"><div className="ar-wrap"><h2>Current limits.</h2><p>The present runtime can resume bounded work while its host or scheduled runner is active. It does not independently operate a company, acquire customers, deploy its own releases or change its safeguards.</p><Action href="https://github.com/Vishn-AI/VishnAI" primary>Inspect the source code</Action></div></section>
 </div>;
}

export function ContactPage2027(){
 return <div className="ar-page ar-contact">
  <header className="ar-page-hero ar-wrap"><Eyebrow>VISHN / CONTACT</Eyebrow><h1>Contact Vishn.</h1><p className="ar-lede">For research questions, technical correspondence and collaboration enquiries.</p></header>
  <PageArt src="/editorial/clouds.svg" alt="An atmospheric study of layered clouds and changing light."/>
  <section className="ar-contact-list ar-wrap">
   <article><div><Eyebrow>RESEARCH AND ENGINEERING</Eyebrow><h2>Discuss the work.</h2><p>Questions about methods, source code, reproducibility and technical findings.</p></div><Action href="https://github.com/Vishn-AI/research/issues">Open research discussions</Action></article>
   <article><div><Eyebrow>COMMUNITY</Eyebrow><h2>Join the conversation.</h2><p>General discussion with people following the Vishn project.</p></div><Action href="https://discord.gg/g2ZrucgvT">Visit the community</Action></article>
  </section>
 </div>;
}
