const Arrow=()=> <span aria-hidden="true">↗</span>;
export function AnthropicStyleHome(){
 return <div className="v2-page v2-home">
  <section className="v2-hero v2-wrap">
   <div className="v2-kicker"><span>VISHN</span><span>INDEPENDENT RESEARCH &amp; ENGINEERING</span></div>
   <div className="v2-hero-grid">
    <div className="v2-hero-copy">
     <h1>Building an intelligence system means proving what it can do.</h1>
     <p className="v2-deck">Vishn is an independent effort to develop an intelligence system and the foundations needed to evaluate it.</p>
     <p className="v2-body">The long-term aim is an independently operated system that can research, learn, reason and act across increasingly broad tasks. That is an objective, not a description of the current software. The present work is foundational: runtime infrastructure, bounded research execution, persistent evidence and a learning system whose integrity must be repaired before learning can safely resume.</p>
     <div className="v2-links"><a className="v2-primary-link" href="/research">Explore the research <Arrow/></a><a href="/product">Inspect the systems <Arrow/></a></div>
    </div>
    <figure className="v2-hero-art"><img src="/artwork/intelligence-state-space.svg" alt="A conceptual mathematical illustration of interacting state spaces and possible paths through them."/><figcaption><span>RESEARCH PLATE 01</span><span>STATE, STRUCTURE &amp; POSSIBILITY</span></figcaption></figure>
   </div>
   <div className="v2-meta-row"><span>MATHEMATICAL QUESTIONS</span><span>COMPUTATIONAL SYSTEMS</span><span>VERIFIABLE EVIDENCE</span></div>
  </section>
  <section className="v2-thesis"><div className="v2-wrap v2-two-col">
   <div><p className="v2-eyebrow">THE QUESTION</p><h2>How can a system acquire capabilities that survive unfamiliar problems?</h2></div>
   <div className="v2-prose"><p>Solving a task once is not the same as learning a reusable method. A system may succeed through memorised examples, a narrow benchmark or assumptions that hold only in a controlled setting. The harder question is whether it can identify the structure of a problem, form a method, test that method and transfer it without losing reliability.</p><p>That question requires more than a capable model. It requires memory with provenance, controlled execution, independent evaluation, durable records and a way to detect when an apparent improvement is not real.</p></div>
  </div></section>
  <section className="v2-wrap v2-research-block">
   <div className="v2-section-heading"><div><p className="v2-eyebrow">RESEARCH DIRECTIONS</p><h2>Questions, not declared achievements.</h2></div><p>These directions organise the work. They do not imply that the underlying problems have been solved or that a general intelligence system exists.</p></div>
   <div className="v2-research-grid">
    <a href="/research/comp-001"><span>01 / REPRESENTATION</span><h3>What structure should a system preserve?</h3><p>Whether reusable representations support composition and transfer beyond familiar examples.</p><b>COMP-001 <Arrow/></b></a>
    <a href="/research/vishn-r001"><span>02 / LEARNING</span><h3>What counts as durable learning?</h3><p>Whether a measured gain persists after delay and transfers to held-out tasks.</p><b>VISHN-R001 <Arrow/></b></a>
    <a href="/research/exp-006"><span>03 / MEMORY</span><h3>How should knowledge be revised?</h3><p>How provenance, valid time, corrections and uncertainty should shape retrieved state.</p><b>EXP-006 <Arrow/></b></a>
    <a href="/research/exp-005"><span>04 / CONTROL</span><h3>When does an action remain valid?</h3><p>How changing evidence and permissions affect the interval between decision and effect.</p><b>EXP-005 <Arrow/></b></a>
    <a href="/research/general-intelligence"><span>05 / GENERAL INTELLIGENCE</span><h3>How should broad capability be tested?</h3><p>Which task families, transfer tests and reliability measures would support a defensible claim?</p><b>Research programme <Arrow/></b></a>
    <a href="/research/genesis-001"><span>06 / RESEARCH METHOD</span><h3>How can experiments resist self-deception?</h3><p>How protocols, independent checks, retained evidence and replication should fit together.</p><b>GENESIS-001 <Arrow/></b></a>
   </div>
   <div className="v2-section-end"><a href="/research">Read the research record <Arrow/></a><a href="/conjectures">Open conjectures <Arrow/></a></div>
  </section>
  <section className="v2-feature-band"><div className="v2-wrap v2-feature-grid">
   <figure><img src="/artwork/research-kernel-loop.svg" alt="A conceptual diagram of a research execution and verification loop."/><figcaption><span>ENGINEERING RECORD</span><span>FOUNDATION</span></figcaption></figure>
   <div><p className="v2-eyebrow">CURRENT ENGINEERING</p><p className="v2-status">FOUNDATION IN DEVELOPMENT · LEARNING WRITES CURRENTLY BLOCKED</p><h2>The infrastructure is not yet proof of intelligence.</h2><p>The latest documented handoff records a deployed core runtime and learning runtime, a bounded research path and a persistent learning journal. It also records a damaged learning event chain and no persisted, independently verified research executions. The next milestone is to repair integrity and complete one verified experiment—not to claim autonomous self-improvement before it is demonstrated.</p><a href="/product">Read the systems status <Arrow/></a></div>
  </div></section>
  <section className="v2-wrap v2-evidence">
   <div className="v2-section-heading"><div><p className="v2-eyebrow">EVIDENCE STANDARD</p><h2>Every claim has a boundary.</h2></div><p>Ambition sets the direction. Evidence sets the language we are entitled to use.</p></div>
   <div className="v2-evidence-grid">
    <article><span>01</span><h3>Specification</h3><p>A defined question, assumptions and a test that could disprove it.</p></article>
    <article><span>02</span><h3>Implementation</h3><p>Code and tests that establish what a particular software path does.</p></article>
    <article><span>03</span><h3>Evaluation</h3><p>Measured results against relevant baselines, with failure and limits reported.</p></article>
    <article><span>04</span><h3>Replication</h3><p>Independent evidence that a result survives a separate check or rerun.</p></article>
   </div>
   <p className="v2-note">A scheduled job is not research. A stored lesson is not learning. A benchmark result is not general intelligence.</p>
   <div className="v2-section-end"><a href="/policy">Read the policy <Arrow/></a><a href="/company">About Vishn <Arrow/></a></div>
  </section>
 </div>;
}