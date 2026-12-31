const Arrow=()=> <span aria-hidden="true">↗</span>;

export function AnthropicStyleHome(){
 return <div className="v2-page v2-home">
  <section className="v2-hero v2-wrap">
   <div className="v2-kicker"><span>V/SHN</span><span>INDEPENDENT RESEARCH &amp; ENGINEERING</span></div>
   <div className="v2-hero-grid">
    <div className="v2-hero-copy">
     <h1>How does a system learn, reason and act beyond familiar examples?</h1>
     <p className="v2-deck">Vishn investigates the mechanisms beneath intelligent behaviour: representation, memory, learning, reasoning, planning and reliable action.</p>
     <p className="v2-body">Vishn is an early-stage, independent research and engineering effort. We publish the questions being studied, the systems and experiments built to examine them, and the evidence those efforts produce. A research direction is not a result; a working prototype is not a validated capability.</p>
     <div className="v2-links"><a className="v2-primary-link" href="/research">Explore the research <Arrow/></a><a href="/policy">Read our standards <Arrow/></a></div>
    </div>
    <figure className="v2-hero-art"><img src="/artwork/intelligence-state-space.svg" alt="An original research plate exploring possible states and relationships in an intelligent system."/><figcaption><span>RESEARCH PLATE 01</span><span>STATE, STRUCTURE &amp; POSSIBILITY</span></figcaption></figure>
   </div>
   <div className="v2-meta-row"><span>MATHEMATICAL FOUNDATIONS</span><span>COMPUTATIONAL METHODS</span><span>EXPERIMENTAL EVIDENCE</span></div>
  </section>

  <section className="v2-thesis">
   <div className="v2-wrap v2-two-col">
    <div><p className="v2-eyebrow">THE QUESTION</p><h2>Useful intelligence must survive beyond the conditions in which it was acquired.</h2></div>
    <div className="v2-prose"><p>A system can perform well because it has seen similar examples, because a benchmark rewards a narrow strategy, or because the environment is unusually predictable. None of those outcomes alone explains how knowledge becomes reusable.</p><p>A stronger account must explain how a system represents relevant structure, acquires and composes procedures, revises knowledge when evidence changes, and recognises when a familiar method no longer applies. It must account for failure as carefully as success.</p></div>
   </div>
  </section>

  <section className="v2-wrap v2-research-block">
   <div className="v2-section-heading"><div><p className="v2-eyebrow">RESEARCH</p><h2>Connected questions. Separate evidence.</h2></div><p>These directions form a research programme. Their presence here does not imply that each problem has been solved or that a general intelligence system has been built.</p></div>
   <div className="v2-research-grid">
    <a href="/research/comp-001"><span>01 / REPRESENTATION</span><h3>What structure should a system retain?</h3><p>How can representations preserve the relations needed for inference, composition and transfer?</p><b>COMP-001 · bounded study <Arrow/></b></a>
    <a href="/research/vishn-r001"><span>02 / LEARNING</span><h3>When does a correction become knowledge?</h3><p>Can a system retain a procedure only after an independently checked outcome supports it?</p><b>VISHN-R001 · synthetic evaluation <Arrow/></b></a>
    <a href="/research/exp-006"><span>03 / MEMORY</span><h3>How should knowledge change over time?</h3><p>How should a system preserve provenance, distinguish past state from current state, and handle correction?</p><b>EXP-006 · synthetic pilot <Arrow/></b></a>
    <a href="/research/exp-005"><span>04 / REASONING &amp; CONTROL</span><h3>When is an action still justified?</h3><p>How can a decision remain valid when evidence, authority or external state changes before execution?</p><b>EXP-005 · formal working paper <Arrow/></b></a>
    <a href="/research/general-intelligence"><span>05 / GENERAL INTELLIGENCE</span><h3>What would broad capability require?</h3><p>Which abilities, forms of transfer and kinds of reliability should be demonstrated across unfamiliar domains?</p><b>Research programme <Arrow/></b></a>
    <a href="/research/genesis-001"><span>06 / SCIENTIFIC METHOD</span><h3>How can a system test its own explanations?</h3><p>How should hypotheses, evaluation, replication and revision be separated and recorded?</p><b>GENESIS-001 · research infrastructure <Arrow/></b></a>
   </div>
   <div className="v2-section-end"><a href="/research">Browse the research record <Arrow/></a></div>
  </section>

  <section className="v2-feature-band">
   <div className="v2-wrap v2-feature-grid">
    <figure><img src="/artwork/research-kernel-loop.svg" alt="The bounded research cycle used to test an intervention, check its outcome and retain a verified correction."/><figcaption><span>VISHN / SYNTHETIC EVALUATION</span><span>VISHN-R001</span></figcaption></figure>
    <div><p className="v2-eyebrow">EXECUTED STUDY · VISHN-R001</p><p className="v2-status">30 DETERMINISTIC SEEDS · 9,000 EPISODES</p><h2>A verified correction can become a reusable rule.</h2><p>In a registered, stationary and noiseless simulator with three symptoms and three possible interventions, a controller tested interventions, checked the resulting state independently and retained a correction only after the check passed. It recovered 100.00% of 9,000 episodes; fixed one-shot and random one-shot baselines recovered 14.31% and 33.74% respectively.</p><p>The result is limited to this finite environment. It does not demonstrate real-world causal reasoning, held-out generalisation or general intelligence.</p><a href="/research/vishn-r001">Read the method, results and limitations <Arrow/></a></div>
   </div>
  </section>

  <section className="v2-wrap v2-evidence">
   <div className="v2-section-heading"><div><p className="v2-eyebrow">EVIDENCE STANDARD</p><h2>Claims should not outrun the record.</h2></div><p>Each public research record identifies what has been proposed, specified, implemented and tested—and what remains unresolved.</p></div>
   <div className="v2-evidence-grid">
    <article><span>01</span><h3>Conjecture</h3><p>A proposition with stated assumptions and a test that could count against it.</p></article>
    <article><span>02</span><h3>Specification</h3><p>A defined model or protocol. It is not yet an implemented or validated system.</p></article>
    <article><span>03</span><h3>Evaluation</h3><p>A method, baseline, result and limitation tied to a particular setting.</p></article>
    <article><span>04</span><h3>Replication</h3><p>Independent evidence that a result can be reproduced beyond its original run.</p></article>
   </div>
   <p className="v2-note">A synthetic result is evidence about its synthetic setting. A passing software test is evidence about the tested code path. Neither establishes general intelligence.</p>
   <div className="v2-section-end"><a href="/research">Read the research record <Arrow/></a><a href="/policy">Read the policy <Arrow/></a></div>
  </section>

  <section className="v2-about">
   <div className="v2-wrap v2-two-col">
    <div><p className="v2-eyebrow">ABOUT VISHN</p><h2>A long-term question pursued through inspectable work.</h2></div>
    <div className="v2-prose"><p>The research spans mathematics, computer science, systems engineering and empirical evaluation. Its long-term ambition is to understand how artificial systems might acquire reusable capabilities and apply them reliably in unfamiliar situations.</p><p>The work is preliminary. The public record is intended to make the distinction between aspiration and achievement easy to see: what has been specified, what has been implemented, what has been tested and what remains unknown.</p><a href="/company">About the research effort <Arrow/></a></div>
   </div>
  </section>
 </div>;
}
