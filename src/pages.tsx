import { ResearchPublicationIndex } from './ResearchPublicationIndex';
const Arrow=()=> <span className="arrow" aria-hidden="true">↗</span>;
const Label=({children}:{children:string})=><p className="eyebrow">{children}</p>;
export function ResearchPage(){
 const Arrow=()=> <span className="arrow" aria-hidden="true">↗</span>;
 const Label=({children}:{children:string})=><p className="eyebrow">{children}</p>;
 return <div className="research-editorial rv-page">
  <title>Research / Vishn</title>
  <section className="rv-hero">
   <div className="rv-hero-kicker"><span>VISHN / RESEARCH</span><span>MATHEMATICS · COMPUTATION · INTELLIGENT SYSTEMS</span></div>
   <div className="rv-hero-main">
    <div><h1>We study how intelligent systems learn, reason and act.</h1><p>Our research examines the mechanisms behind intelligent behaviour—and the conditions under which those mechanisms fail. We work across representation, memory, learning, reasoning, planning, scientific discovery and control. Each publication records a specific question, a method, the evidence obtained and the limits of the result.</p><a href="#recent-work">Explore the research record <Arrow/></a></div>
    <figure><img src="/artwork/vishn-research-plate.svg" alt="A classical geometric plate with a wireframe polyhedron, intersecting orbital ellipses and measured radii."/><figcaption><span>FIGURE 01 / RELATIONS IN A DYNAMIC SYSTEM</span><span>VISHN / 2026</span></figcaption></figure>
   </div>
   <div className="rv-hero-foot"><span>FORMAL QUESTIONS</span><span>EXECUTABLE METHODS</span><span>REPRODUCIBLE EVIDENCE</span></div>
  </section>
  <section className="rv-intro">
   <div><Label>THE SCOPE</Label><h2>Intelligence is not one mechanism.</h2></div>
   <p>It depends on processes that must work together. A system must form useful representations, retain what matters, learn procedures, select how to reason, plan under uncertainty and respond to the world. We study these capabilities individually and at their interfaces. The long-term question is how they can combine into systems that generalise beyond the conditions in which they were built.</p>
  </section>
  <section className="rv-areas">
   <div className="rv-section-head"><div><Label>RESEARCH AREAS</Label><h2>Six connected lines of inquiry.</h2></div><p>Each area has its own questions and evaluation methods. The links lead to the current programme or the most relevant public record.</p></div>
   <div className="rv-area-grid">
    <a href="/research/general-intelligence" className="rv-area"><img src="/artwork/research-capability-map.svg" alt=""/><span>01 / REPRESENTATION &amp; REASONING</span><h3>How does a system make sense of a problem?</h3><p>Representations, inference, search, abstraction and the selection of reasoning procedures.</p><b>Research programme <Arrow/></b></a>
    <a href="/research/general-intelligence" className="rv-area"><img src="/artwork/learning-transfer.svg" alt=""/><span>02 / LEARNING &amp; ADAPTATION</span><h3>What makes a capability reusable?</h3><p>Acquisition, transfer, retention, feedback and performance under changing conditions.</p><b>Research questions <Arrow/></b></a>
    <a href="/research/general-intelligence" className="rv-area"><img src="/artwork/field-memory.svg" alt=""/><span>03 / MEMORY &amp; STATE</span><h3>What should a system remember?</h3><p>Provenance, temporal state, retrieval, revision and the persistence of useful information.</p><b>Research questions <Arrow/></b></a>
    <a href="/research/general-intelligence" className="rv-area"><img src="/artwork/research-state-dynamics.svg" alt=""/><span>04 / PLANNING &amp; CONTROL</span><h3>How should action respond to change?</h3><p>State estimation, planning, feedback, intervention and control under uncertainty.</p><b>Research questions <Arrow/></b></a>
    <a href="/research/genesis-001" className="rv-area"><img src="/artwork/scientific-method.svg" alt=""/><span>05 / SCIENTIFIC INQUIRY</span><h3>Can a system produce checkable knowledge?</h3><p>Literature synthesis, hypothesis formation, experiment design, analysis and replication.</p><b>Research infrastructure <Arrow/></b></a>
    <a href="/research/exp-005" className="rv-area"><img src="/artwork/validity-contract.svg" alt=""/><span>06 / RELIABLE AGENCY</span><h3>When is an action justified?</h3><p>Authority, specification, execution, verification, oversight and recovery from failure.</p><b>Read EXP-005 <Arrow/></b></a>
   </div>
  </section>
  <section className="rv-feature">
   <div className="rv-feature-copy"><Label>FEATURED WORKING PAPER / EXP-005</Label><p className="rv-feature-status">G0 · FORMAL MODEL · EMPIRICAL EVALUATION PENDING</p><h2>When the facts change after the final check.</h2><p>An agent may verify evidence and authority, then call an external system. If the supporting state changes before the operation takes effect, the action may no longer be justified. EXP-005 formalises this interval, states the assumptions needed for conditional enforcement and gives a testable counterexample to a separate read followed by an unconditional write.</p><a href="/research/exp-005">Read the working paper <Arrow/></a></div>
   <figure><img src="/artwork/validity-contract.svg" alt="A geometric action-validity contract showing validation, conditional commit and independent outcome verification."/><figcaption><span>THE VALIDATION–EFFECT BOUNDARY</span><span>FORMAL MODEL / NOT EXPERIMENTAL DATA</span></figcaption></figure>
  </section>
  <section className="rv-publications" id="recent-work">
   <div className="rv-section-head"><div><Label>PUBLICATIONS &amp; TECHNICAL RECORDS</Label><h2>What has been studied, built and tested.</h2></div><p>Browse the individual records. Select an overview for the question, approach, result and limitations; open the full record for methods and technical detail.</p></div>
   <ResearchPublicationIndex/>
  </section>
  <section className="rv-standard">
   <div><Label>HOW WE REPORT RESEARCH</Label><h2>A result should say exactly what it establishes.</h2></div>
   <div className="rv-standard-grid">
    <article><span>G0 / SPECIFICATION</span><p>Definitions, assumptions, related work, hypotheses and a testable protocol.</p></article>
    <article><span>G1 / IMPLEMENTATION</span><p>Executable code, tests, schemas and a reproducible environment.</p></article>
    <article><span>G2 / EVALUATION</span><p>Relevant baselines, repeated trials, uncertainty and failure analysis.</p></article>
    <article><span>G3 / REPLICATION</span><p>An independent rerun or a separate implementation.</p></article>
    <article><span>G4 / OPERATION</span><p>Governed use with independently checked outcomes.</p></article>
    <article><span>G5 / PUBLIC CLAIM</span><p>Language limited to what the evidence actually supports.</p></article>
   </div>
   <p className="rv-standard-note">A passing test is not a scientific finding. A synthetic result is not evidence of performance in the world. A working implementation is not proof of effectiveness. These distinctions determine how each record is described.</p>
  </section>
  <section className="rv-close"><div><Label>OPEN QUESTIONS</Label><h2>The important questions remain open.</h2></div><div><p>How do capabilities transfer to tasks that were not anticipated? Which forms of memory preserve useful context without preserving error? How should an agent act when evidence, authority or the environment changes? What would count as convincing evidence of generality?</p><a href="/conjectures">Read the current research conjectures <Arrow/></a><a href="/policy">Read the research and engineering policy <Arrow/></a></div></section>
 </div>;
}


export function CompanyPage() {
  return <><title>About / Vishn</title>
    <section className="rv-about-hero">
      <p className="eyebrow">VISHN / ABOUT</p>
      <h1>An independent research and engineering organisation studying intelligent systems.</h1>
      <p>Vishn works on the mathematical, computational and engineering questions behind intelligent behaviour. We define problems, build executable methods and evaluate them under stated conditions. The public record distinguishes research agendas, working implementations, measured results and unresolved questions.</p>
    </section>
    <section className="rv-about-position">
      <div><p className="eyebrow">WHAT WE STUDY</p><h2>How systems represent information, acquire capabilities and act under changing conditions.</h2></div>
      <div><p>The research spans representation, reasoning, memory, learning, planning, scientific inquiry, cybernetics and reliable agency. These are connected problems, but they are not interchangeable: each needs its own definitions, methods and evidence.</p><p>We work from formal questions to software and experiments. Where a claim can be tested, the relevant task, baseline and limitation should be visible. Where the evidence is incomplete, the claim remains provisional.</p></div>
    </section>
    <section className="rv-about-work">
      <div><p className="eyebrow">HOW TO READ THIS SITE</p><h2>Three kinds of public record.</h2></div>
      <div className="rv-about-links">
        <a href="/research"><span>01 / RESEARCH</span><h3>Questions, papers and experiments.</h3><p>Research programmes define the questions. Individual records describe the method, result and boundary of each investigation.</p><b>Browse research <Arrow/></b></a>
        <a href="/product"><span>02 / SYSTEMS</span><h3>Working software and prototypes.</h3><p>Systems pages describe what is currently implemented, what the public environment can do and what remains outside its scope.</p><b>Inspect systems <Arrow/></b></a>
        <a href="/policy"><span>03 / POLICY</span><h3>Standards for research and engineering.</h3><p>Policy describes the commitments governing evidence, authority, privacy, execution, evaluation and correction.</p><b>Read the policy <Arrow/></b></a>
      </div>
    </section>
    <section className="rv-about-boundary">
      <div><p className="eyebrow">CURRENT POSITION</p><h2>Early work. Explicit limits.</h2></div>
      <div><p>Vishn's long-term ambition is to contribute to the development of increasingly capable intelligent systems. The current public work consists of research programmes, formal working papers, bounded experiments and engineering prototypes. It is not evidence that general intelligence or superintelligence has been achieved.</p><p>We do not claim parity with or superiority over other research organisations. Such a comparison would require comparable systems, tasks, resources, held-out evaluations and independent scrutiny.</p></div>
    </section>
  </>;
}


export function ContactPage() {
  return <><title>Contact / Vishn</title>
    <section className="rv-contact-hero">
      <p className="eyebrow">VISHN / CONTACT</p>
      <h1>Start with a specific question.</h1>
      <p>For research feedback, point to the paper, experiment or claim. For a software issue, include the version and a minimal reproduction. Clear reports help us investigate and correct the public record.</p>
    </section>
    <section className="rv-contact-grid">
      <article><span>01 / RESEARCH</span><h2>Discuss a paper or result.</h2><p>Challenge an assumption, suggest relevant prior work or discuss an interpretation. Public discussion keeps the reasoning visible to other readers.</p><a href="https://github.com/Vishn-AI/research/discussions" target="_blank" rel="noreferrer">Research discussions <Arrow/></a></article>
      <article><span>02 / REPRODUCIBILITY</span><h2>Report a result that does not reproduce.</h2><p>Include the record ID, commit, command, environment, expected output and observed output. State which step diverges.</p><a href="https://github.com/Vishn-AI/research/issues" target="_blank" rel="noreferrer">Research issues <Arrow/></a></article>
      <article><span>03 / ENGINEERING</span><h2>Report a software defect.</h2><p>Use a minimal reproduction and remove tokens, personal data, customer records and other confidential material.</p><a href="https://github.com/Vishn-AI/VishnAI/issues" target="_blank" rel="noreferrer">Engineering issues <Arrow/></a></article>
      <article><span>04 / COMMUNITY</span><h2>Follow the work.</h2><p>Discord is for general discussion and updates. It is public and is not a private support channel.</p><a href="https://discord.gg/g2ZrucgvT" target="_blank" rel="noreferrer">Vishn community <Arrow/></a></article>
    </section>
    <section className="rv-contact-note" id="email"><div><p className="eyebrow">DIRECT CONTACT</p><h2>No public email address is configured yet.</h2></div><div><p>We will publish an address when an organisational inbox is ready. Until then, use the channel that matches your enquiry rather than sending messages to an unmonitored address.</p><p>Do not post credentials, private correspondence, personal data or customer information in public channels. Commercial discussions and access to private company data require an appropriate secure process and adult oversight.</p></div></section>
  </>;
}


export function NotFoundPage() { return <><title>Not found / Vishn</title><section className="subhero wrap"><title>404 / Vishn</title><Label>404 / NOT FOUND</Label><h1>This page does not exist.</h1><a className="button button-dark" href="/">Return home <Arrow /></a></section></>; }
