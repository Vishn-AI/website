const Arrow = () => <span aria-hidden="true">↗</span>;
const topics = [
  ['01 / REPRESENTATION', 'What structure should a system retain?', 'How can internal representations preserve relations needed for inference, composition and transfer?', '/research/comp-001', 'COMP-001 · BOUNDED STUDY'],
  ['02 / LEARNING', 'When does a correction become knowledge?', 'Can a system retain a procedure only after an independently checked outcome supports it?', '/research/vishn-r001', 'VISHN-R001 · SYNTHETIC EVALUATION'],
  ['03 / MEMORY', 'How should knowledge change over time?', 'How should provenance, validity, correction and uncertainty be represented?', '/research/exp-006', 'EXP-006 · SYNTHETIC PILOT'],
  ['04 / REASONING & CONTROL', 'When is an action still justified?', 'How can a decision remain valid when evidence or external state changes before execution?', '/research/exp-005', 'EXP-005 · FORMAL WORKING PAPER'],
  ['05 / GENERAL INTELLIGENCE', 'What would broad capability require?', 'Which forms of transfer and reliability should be demonstrated across unfamiliar domains?', '/research/general-intelligence', 'RESEARCH AGENDA'],
  ['06 / SCIENTIFIC METHOD', 'How can explanations be tested?', 'How should hypotheses, evaluation, replication and revision be separated and recorded?', '/research/genesis-001', 'GENESIS-001 · TECHNICAL RECORD'],
];
export function AnthropicStyleHome() {
 return <div className="vsite-page">
  <section className="vsite-hero vsite-wrap">
   <div className="vsite-kicker"><span>VISHN / PRIVATE RESEARCH INTELLIGENCE</span><span>MATHEMATICS · COMPUTATION · SYSTEMS</span></div>
   <div className="vsite-hero-grid">
    <div><p className="editorial-eyebrow">THE FOUNDATIONS OF INTELLIGENT SYSTEMS</p><h1>Intelligence is a scientific question before it is a product claim.</h1>
     <p className="vsite-deck">Vishn investigates how artificial systems might represent the world, acquire reusable capabilities, reason under uncertainty and act reliably.</p>
     <p className="vsite-copy">We publish research questions, implementations, experiments and limitations. Vishn is an early-stage private research intelligence. It does not claim achieved AGI or SI.</p>
     <a className="vsite-link" href="/research">Explore the research <Arrow /></a>
    </div>
    <figure className="vsite-figure"><img src="/artwork/classical-study.svg" alt="An original geometric study of a classical figure, drawn as a conceptual research plate."/><figcaption><span>RESEARCH PLATE 01</span><span>FORM · OBSERVATION · REASON</span></figcaption></figure>
   </div>
  </section>
  <section className="vsite-band"><div className="vsite-wrap vsite-two-col"><div><p className="editorial-eyebrow">THE CENTRAL QUESTION</p><h2>Can a system acquire knowledge that survives beyond the conditions in which it learned?</h2></div><div className="vsite-prose"><p>Performance on a familiar task does not, by itself, establish transferable understanding. A stronger account must explain how a system represents relevant structure, acquires and composes procedures, revises beliefs when evidence changes and recognises when a method no longer applies.</p><p>We approach these questions through mathematical analysis, executable models and controlled experiments. Failure and uncertainty belong in the record alongside positive results.</p></div></div></section>
  <section className="vsite-wrap vsite-section"><div className="vsite-section-head"><div><p className="editorial-eyebrow">RESEARCH PROGRAMME</p><h2>Connected questions. Separate evidence.</h2></div><p>Each area has its own methods and limits. A research direction is not a result, and a prototype is not a validated capability.</p></div>
   <div className="vsite-research-grid">{topics.map(([tag,title,desc,href,status])=><a href={href} key={tag}><span>{tag}</span><h3>{title}</h3><p>{desc}</p><b>{status} <Arrow /></b></a>)}</div>
   <div className="vsite-end-link"><a className="vsite-link" href="/research">Browse the research record <Arrow /></a></div>
  </section>
  <section className="vsite-feature"><div className="vsite-wrap vsite-feature-grid"><figure className="vsite-figure"><img src="/artwork/validation-to-effect-gap.svg" alt="Conceptual diagram of the interval between validating a decision and executing its effect."/><figcaption><span>FORMAL WORKING PAPER</span><span>EXP-005</span></figcaption></figure><div><p className="editorial-eyebrow">FEATURED RESEARCH</p><h2>Validity between decision and execution.</h2><p>A system may validate evidence and authority, then act after the underlying state has changed. EXP-005 defines this validation-to-effect gap and analyses conditional execution as a possible control. Its empirical test remains pending.</p><p className="vsite-status">FORMAL MODEL · NO EXPERIMENTAL RESULT CLAIMED</p><a className="vsite-link" href="/research/exp-005">Read the working paper <Arrow /></a></div></div></section>
  <section className="vsite-wrap vsite-section"><div className="vsite-section-head"><div><p className="editorial-eyebrow">EVIDENCE STANDARD</p><h2>Claims should not outrun the record.</h2></div><p>Research records distinguish what has been proposed, specified, implemented, evaluated and independently replicated.</p></div><div className="vsite-evidence-grid">
   <article><span>01</span><h3>Conjecture</h3><p>A proposition with explicit assumptions and a test that could count against it.</p></article>
   <article><span>02</span><h3>Specification</h3><p>A defined model or protocol. Not yet an implemented or validated system.</p></article>
   <article><span>03</span><h3>Evaluation</h3><p>A method, baseline, result and limitation tied to a particular setting.</p></article>
   <article><span>04</span><h3>Replication</h3><p>Independent evidence that a result can be reproduced beyond its original run.</p></article>
  </div><p className="vsite-note">A synthetic result is evidence about its synthetic setting. A passing software test is evidence about the tested code path. Neither establishes general intelligence.</p></section>
  <section className="vsite-dark"><div className="vsite-wrap vsite-two-col"><div><p className="editorial-eyebrow">ABOUT VISHN</p><h2>A long-term inquiry pursued through inspectable work.</h2></div><div className="vsite-prose"><p>Vishn is a private research intelligence. Commercial products are separate systems with their own users, responsibilities and evidence standards.</p><p>Our aim is to make the distinction between aspiration and achievement visible in every public claim.</p><a className="vsite-link vsite-link-light" href="/company">About Vishn <Arrow /></a></div></div></section>
 </div>;
}
