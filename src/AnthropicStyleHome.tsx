import { useEffect } from 'react';

const Arrow=()=> <span aria-hidden="true">↗</span>;

export function AnthropicStyleHome(){
 useEffect(()=>{
  const nodes=document.querySelectorAll<HTMLElement>('[data-reveal]');
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){nodes.forEach(n=>n.classList.add('is-visible'));return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target);}}),{threshold:.12});
  nodes.forEach(n=>observer.observe(n));return()=>observer.disconnect();
 },[]);
 return <div className="vhome vishn-home vh-home-v3">
  <section className="v3-hero">
   <div className="v3-overline"><span>VISHN</span><span>RESEARCH · COMPUTATION · ENGINEERING</span></div>
   <div className="v3-hero-grid">
    <div className="v3-hero-copy">
     <p className="v3-kicker">A RESEARCH ORGANISATION</p>
     <h1>How does intelligence generalise?</h1>
     <p className="v3-lede">A system can solve a problem it has seen before. The harder question is whether it can recognise what matters when the problem changes.</p>
     <p className="v3-body">Vishn is an independent research and engineering effort concerned with that question. We work across mathematical models, computational systems and controlled experiments. Our present work is preliminary: it includes formal proposals, research infrastructure, synthetic studies and software prototypes. It does not establish general intelligence.</p>
     <div className="v3-links"><a className="v3-primary" href="/research">Read the research <Arrow/></a><a href="/conjectures">Open conjectures <Arrow/></a></div>
    </div>
    <figure className="v3-hero-art">
     <img src="/artwork/vishn-state-space-plate.svg" alt="A schematic state space with transformations between representations and a held-out region."/>
     <figcaption><span>RESEARCH NOTE 01</span><span>REPRESENTATION · TRANSFER</span></figcaption>
    </figure>
   </div>
   <div className="v3-hero-foot"><span>FORMAL QUESTIONS</span><span>EXECUTABLE METHODS</span><span>TESTABLE CLAIMS</span></div>
  </section>
  <section className="v3-feature" data-reveal>
   <div className="v3-feature-art"><img src="/artwork/validity-contract.svg" alt="A decision lifecycle showing validation, conditional execution and verification of the resulting state."/></div>
   <div className="v3-feature-copy"><p className="v3-kicker">CURRENT WORK · EXP-005</p><h2>When does a valid decision stop being valid?</h2><p>A system may check its evidence and authority, then act after the underlying state has changed. EXP-005 formalises this validation-to-effect gap and proposes conditional execution as one possible control. The paper is a formal working model; its proposed interleaving experiment has not yet been run.</p><p className="v3-status">FORMAL MODEL · EMPIRICAL TEST PENDING</p><a href="/research/exp-005">Read the working paper <Arrow/></a></div>
  </section>
  <section className="v3-research" data-reveal>
   <div className="v3-section-heading"><div><p className="v3-kicker">RESEARCH QUESTIONS</p><h2>What must a capable system get right?</h2></div><p>These questions are related, but none is a substitute for the others. Each requires its own theory, implementation and evidence.</p></div>
   <div className="v3-research-list">
    <a href="/research/comp-001"><span>01</span><div><h3>Representation and abstraction</h3><p>What structure does a system preserve when it compresses a problem into an internal representation?</p></div><Arrow/></a>
    <a href="/research/vishn-r001"><span>02</span><div><h3>Learning and transfer</h3><p>Which acquired procedures remain useful when tasks, conditions or feedback change?</p></div><Arrow/></a>
    <a href="/research/exp-006"><span>03</span><div><h3>Memory and temporal state</h3><p>How should a system distinguish what happened, what is currently true and what it once believed?</p></div><Arrow/></a>
    <a href="/research/exp-002"><span>04</span><div><h3>Decision and control</h3><p>How can an action remain justified as the world changes between observation and effect?</p></div><Arrow/></a>
    <a href="/research/genesis-001"><span>05</span><div><h3>Scientific method</h3><p>How can machine-generated hypotheses be tested without reproducing the generator's own errors?</p></div><Arrow/></a>
    <a href="/research/exp-005"><span>06</span><div><h3>Agency and authority</h3><p>What evidence and permission are required before a system changes an external state?</p></div><Arrow/></a>
   </div>
   <a className="v3-all-link" href="/research">View the research record <Arrow/></a>
  </section>
  <section className="v3-position" data-reveal>
   <div><p className="v3-kicker">HOW WE WORK</p><h2>Ambition is not evidence.</h2></div>
   <div><p>We distinguish a question from a conjecture, a conjecture from a formal result, and a working implementation from an evaluated capability. A result is meaningful only in relation to its assumptions, baselines, data, protocol and failure cases.</p><p>Some published work is synthetic. Some proposals remain unimplemented. Some systems are prototypes. We state these boundaries because they determine what a reader can reasonably conclude—and what the next experiment must establish.</p><div className="v3-links"><a href="/research">Research record <Arrow/></a><a href="/policy">Principles and policy <Arrow/></a><a href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Research repository <Arrow/></a></div></div>
  </section>
 </div>;
}
