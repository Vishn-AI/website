import { ResearchPublicationIndex } from './ResearchPublicationIndex';
const Arrow=()=> <span className="arrow" aria-hidden="true">↗</span>;
const Label=({children}:{children:string})=><p className="eyebrow">{children}</p>;
export function ResearchPage(){
 return <div className="research-editorial rv-page rv-research-v3">
  <title>Research / Vishn</title>
  <section className="r3-hero">
   <div className="r3-kicker"><span>VISHN / RESEARCH</span><span>MATHEMATICS · COMPUTATION · INTELLIGENT SYSTEMS</span></div>
   <div className="r3-hero-main">
    <div><h1>Research into the mechanisms of intelligence.</h1><p>We investigate how intelligent systems represent problems, acquire and retain capabilities, reason under uncertainty and act in changing environments. The work ranges from formal questions to software and controlled experiments.</p><a href="#recent-work">Browse papers and technical records <Arrow/></a></div>
    <figure><img src="/artwork/vishn-state-space-plate.svg" alt="A conceptual mathematical construction of state spaces and transformations."/><figcaption><span>RESEARCH PLATE 01</span><span>CONCEPTUAL MODEL · NOT DATA</span></figcaption></figure>
   </div>
  </section>
  <section className="r3-teams">
   <div className="r3-section-head"><div><p className="eyebrow">RESEARCH AREAS</p><h2>Questions across six connected fields.</h2></div><p>These are active lines of inquiry, not claims of completed capability. Each needs its own definitions, methods and evaluation.</p></div>
   <div className="r3-area-list">
    <a href="/research/general-intelligence"><span>01</span><div><h3>Representation and reasoning</h3><p>How are problems encoded, abstractions formed and inference procedures selected?</p></div><b>Programme <Arrow/></b></a>
    <a href="/research/general-intelligence"><span>02</span><div><h3>Learning and adaptation</h3><p>How are capabilities acquired, retained and transferred to unfamiliar tasks?</p></div><b>Programme <Arrow/></b></a>
    <a href="/research/general-intelligence"><span>03</span><div><h3>Memory and state</h3><p>How should a system preserve source, time, context and revisions when information changes?</p></div><b>Programme <Arrow/></b></a>
    <a href="/research/general-intelligence"><span>04</span><div><h3>Planning and control</h3><p>How can a system choose actions, observe their effects and adapt under uncertainty?</p></div><b>Programme <Arrow/></b></a>
    <a href="/research/genesis-001"><span>05</span><div><h3>Scientific inquiry</h3><p>How can hypotheses, experiments and independent checks produce reproducible knowledge?</p></div><b>Research infrastructure <Arrow/></b></a>
    <a href="/research/exp-005"><span>06</span><div><h3>Reliable agency</h3><p>When do evidence, authority and constraints justify an action—and how is that validity preserved?</p></div><b>Working paper <Arrow/></b></a>
   </div>
  </section>
  <section className="r3-feature">
   <div className="r3-feature-image"><img src="/artwork/validity-contract.svg" alt="A formal action lifecycle showing validation, conditional commit and postcondition verification."/></div>
   <div><p className="eyebrow">FEATURED WORKING PAPER · EXP-005</p><p className="r3-status">G0 · FORMAL MODEL · EXPERIMENT NOT YET RUN</p><h2>When a decision outlives the facts that justified it.</h2><p>An agent can check evidence and authority, then act after either has changed. This paper defines the validation-to-effect gap, states the assumptions required for conditional enforcement and proposes an experiment comparing target-side checks with a separate read followed by an unconditional write.</p><a href="/research/exp-005">Read the paper <Arrow/></a></div>
  </section>
  <section className="r3-records" id="recent-work">
   <div className="r3-section-head"><div><p className="eyebrow">PUBLICATIONS &amp; TECHNICAL RECORDS</p><h2>Published work and work in progress.</h2></div><p>Each record identifies its question, approach, evidence and limits. Open the overview for a concise account or the full record for technical detail.</p></div>
   <ResearchPublicationIndex/>
  </section>
  <section className="r3-method">
   <div><p className="eyebrow">EVIDENCE STANDARD</p><h2>Different stages require different evidence.</h2></div>
   <div className="r3-method-grid">
    <article><span>G0</span><h3>Specification</h3><p>Definitions, assumptions, related work and a falsifiable protocol.</p></article>
    <article><span>G1</span><h3>Implementation</h3><p>Executable code, tests and a reproducible environment.</p></article>
    <article><span>G2</span><h3>Evaluation</h3><p>Baselines, repeated trials, uncertainty and failure analysis.</p></article>
    <article><span>G3</span><h3>Replication</h3><p>An independent rerun or separate implementation.</p></article>
   </div>
   <p className="r3-note">A passing software test is not a scientific finding. A synthetic result does not establish performance in the world. Each publication states the level of evidence it has reached.</p>
  </section>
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
    <section className="rv-contact-note" id="email"><div><p className="eyebrow">DIRECT CONTACT</p><h2>No public organisational inbox is configured yet.</h2></div><div><p>Until a dedicated address is ready, use the channel that matches your enquiry. Research discussions and issue reports keep technical feedback attached to the relevant public record.</p><p>Do not post credentials, private correspondence, personal data or customer information in public channels. Commercial discussions and access to private company data require an appropriate secure process and adult oversight.</p></div></section>
  </>;
}


export function NotFoundPage() { return <><title>Not found / Vishn</title><section className="subhero wrap"><title>404 / Vishn</title><Label>404 / NOT FOUND</Label><h1>This page does not exist.</h1><a className="button button-dark" href="/">Return home <Arrow /></a></section></>; }
