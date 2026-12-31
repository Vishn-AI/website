const Arrow=()=> <span aria-hidden="true">↗</span>;

export function AnthropicStyleHome(){
 return <div className="v2-page v2-home">
  <section className="v2-hero v2-wrap">
   <div className="v2-kicker"><span>VISHN</span><span>INDEPENDENT RESEARCH &amp; ENGINEERING</span></div>
   <div className="v2-hero-grid">
    <div className="v2-hero-copy">
     <h1>What would it take to build intelligence that can learn beyond its experience?</h1>
     <p className="v2-deck">The question reaches from the mathematics of representation to the mechanisms of memory, reasoning, adaptation and action.</p>
     <p className="v2-body">Vishn is an independent research and engineering effort pursuing the foundations of intelligent systems. The ambition is broad: to understand how a system might acquire useful models of the world, form new capabilities, and apply them reliably in situations it has not encountered before. The work is at an early stage. We publish questions, formal models, prototypes and experiments with their evidence and limitations made explicit.</p>
     <div className="v2-links"><a className="v2-primary-link" href="/research">Explore our research <Arrow/></a><a href="/research/general-intelligence">The research programme <Arrow/></a></div>
    </div>
    <figure className="v2-hero-art"><img src="/artwork/intelligence-state-space.svg" alt="A conceptual mathematical illustration of interacting state spaces and possible paths through them."/><figcaption><span>RESEARCH PLATE 01</span><span>STATE, STRUCTURE &amp; POSSIBILITY</span></figcaption></figure>
   </div>
   <div className="v2-meta-row"><span>MATHEMATICAL FOUNDATIONS</span><span>COMPUTATIONAL METHODS</span><span>EXPERIMENTAL EVIDENCE</span></div>
  </section>

  <section className="v2-thesis">
   <div className="v2-wrap v2-two-col">
    <div><p className="v2-eyebrow">THE PROBLEM</p><h2>Intelligence is more than the ability to solve a task once.</h2></div>
    <div className="v2-prose"><p>A system can perform well because it has encountered similar examples, because the test rewards a narrow strategy, or because its environment has been made unusually predictable. None of these, on its own, explains how knowledge becomes reusable.</p><p>A deeper account must address how useful structure is represented, how procedures are acquired and composed, how knowledge survives correction, and how a system recognises when a familiar method no longer applies. It must also explain failure—not only success.</p></div>
   </div>
  </section>

  <section className="v2-wrap v2-research-block">
   <div className="v2-section-heading"><div><p className="v2-eyebrow">RESEARCH</p><h2>Questions that span the system.</h2></div><p>These are connected research directions, not claims that each problem has been solved. Each requires its own theory, methods and tests.</p></div>
   <div className="v2-research-grid">
    <a href="/research/comp-001"><span>01 / REPRESENTATION</span><h3>What should a system understand about a problem?</h3><p>How can internal representations preserve relations that matter for inference, composition and transfer?</p><b>Compositionality study <Arrow/></b></a>
    <a href="/research/vishn-r001"><span>02 / LEARNING</span><h3>How does a capability become durable?</h3><p>How can learning be distinguished from memorisation, short-lived adaptation or a favourable test distribution?</p><b>Verified-outcome study <Arrow/></b></a>
    <a href="/research/exp-006"><span>03 / MEMORY</span><h3>How should knowledge change over time?</h3><p>How should a system preserve provenance, distinguish historical truth from current state, and handle correction?</p><b>Temporal-state pilot <Arrow/></b>
    </a>
    <a href="/research/exp-005"><span>04 / REASONING &amp; CONTROL</span><h3>When is an action still justified?</h3><p>How can a decision remain valid when evidence, permissions or external state can change before execution?</p><b>Working paper EXP-005 <Arrow/></b></a>
    <a href="/research/general-intelligence"><span>05 / GENERAL INTELLIGENCE</span><h3>What would broad capability actually require?</h3><p>Which abilities, forms of transfer and kinds of reliability must be demonstrated across unfamiliar domains?</p><b>Research programme <Arrow/></b></a>
    <a href="/research/genesis-001"><span>06 / SCIENTIFIC METHOD</span><h3>How can a system discover without fooling itself?</h3><p>How should hypothesis generation, evaluation, replication and revision be separated and recorded?</p><b>Research infrastructure <Arrow/></b></a>
   </div>
   <div className="v2-section-end"><a href="/research">Browse the research record <Arrow/></a></div>
  </section>

  <section className="v2-feature-band">
   <div className="v2-wrap v2-feature-grid">
    <figure><img src="/artwork/validation-to-effect-gap.svg" alt="A conceptual diagram showing the gap between validating a decision and its later external effect."/><figcaption><span>VISHN / WORKING PAPER</span><span>EXP-005</span></figcaption></figure>
    <div><p className="v2-eyebrow">CURRENT WORK · EXP-005</p><p className="v2-status">FORMAL WORKING PAPER · EMPIRICAL EVALUATION PENDING</p><h2>Decision validity at the boundary of action.</h2><p>A decision may be justified when it is checked and unjustified by the time it takes effect. This working paper defines that interval and analyses conditional execution under explicit assumptions. Its central experiment has not yet been run.</p><a href="/research/exp-005">Read the working paper <Arrow/></a></div>
   </div>
  </section>

  <section className="v2-wrap v2-evidence">
   <div className="v2-section-heading"><div><p className="v2-eyebrow">OUR STANDARD</p><h2>Ambition does not substitute for evidence.</h2></div><p>We want to work on difficult, consequential questions. That makes precision in public claims more important, not less.</p></div>
   <div className="v2-evidence-grid">
    <article><span>01</span><h3>Conjecture</h3><p>A proposition with stated assumptions and a test that could count against it.</p></article>
    <article><span>02</span><h3>Formalisation</h3><p>A defined model or specification. It is not yet an implemented or validated system.</p></article>
    <article><span>03</span><h3>Experiment</h3><p>A method, baseline, result and limitation tied to a particular evaluation setting.</p></article>
    <article><span>04</span><h3>Replication</h3><p>Independent evidence that a result can be reproduced beyond its original run.</p></article>
   </div>
   <p className="v2-note">A synthetic result is evidence about the synthetic setting. A passing test is evidence about the tested code path. Neither establishes general intelligence.</p>
   <div className="v2-section-end"><a href="/conjectures">Read open conjectures <Arrow/></a><a href="/policy">Read research and engineering policy <Arrow/></a></div>
  </section>

  <section className="v2-about">
   <div className="v2-wrap v2-two-col">
    <div><p className="v2-eyebrow">ABOUT VISHN</p><h2>A long-term question pursued through concrete work.</h2></div>
    <div className="v2-prose"><p>Vishn is organised around a foundational question: what mechanisms would allow an artificial system to learn, reason and act across a broad range of unfamiliar situations? The question is larger than any one model, benchmark or product. It calls for work across mathematics, computer science, systems engineering and empirical evaluation.</p><p>The organisation is small and its research is preliminary. We do not present an aspiration as an achievement. The public record is intended to show what has been specified, what has been implemented, what has been tested and what remains unknown.</p><a href="/research/general-intelligence">Read the research programme <Arrow/></a></div>
   </div>
  </section>
 </div>;
}