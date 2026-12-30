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
  <title>Home / Vishn</title>
  <section className="v3-hero">
   <div className="v3-overline"><span>VISHN</span><span>INDEPENDENT RESEARCH &amp; ENGINEERING</span></div>
   <div className="v3-hero-grid">
    <div className="v3-hero-copy">
     <p className="v3-kicker">RESEARCH INTO INTELLIGENT SYSTEMS</p>
     <h1>How does intelligence generalise?</h1>
     <p className="v3-lede">Vishn studies the mechanisms that let intelligent systems learn, reason, remember and act beyond familiar conditions.</p>
     <p className="v3-body">We develop mathematical descriptions, build computational systems and test specific claims through controlled experiments. The work is early. This site records what has been proposed, implemented and measured—along with what remains unresolved.</p>
     <div className="v3-links"><a href="/research" className="v3-primary">Explore the research <Arrow/></a><a href="/company">About Vishn <Arrow/></a></div>
    </div>
    <figure className="v3-hero-art">
     <img src="/artwork/vishn-state-space-plate.svg" alt="A mathematical construction showing a state space, transformations between states and transfer to a new domain."/>
     <figcaption><span>RESEARCH PLATE 01</span><span>STATE · TRANSFORMATION · TRANSFER</span></figcaption>
    </figure>
   </div>
   <div className="v3-hero-foot"><span>MATHEMATICAL MODELS</span><span>COMPUTATIONAL METHODS</span><span>EMPIRICAL TESTS</span></div>
  </section>
  <section className="v3-feature" data-reveal>
   <div className="v3-feature-art"><img src="/artwork/validity-contract.svg" alt="The sequence from checking evidence and authority to conditional execution and outcome verification."/></div>
   <div className="v3-feature-copy"><p className="v3-kicker">FEATURED WORKING PAPER · EXP-005</p><h2>A decision can become invalid between checking and acting.</h2><p>An agent may verify its evidence and authority, then act after the underlying state has changed. EXP-005 defines this validation-to-effect problem and specifies a conditional-commit model. The formal analysis is published; the proposed interleaving experiment has not yet been run.</p><p className="v3-status">G0 · FORMAL MODEL · EMPIRICAL EVALUATION PENDING</p><a href="/research/exp-005">Read the working paper <Arrow/></a></div>
  </section>
  <section className="v3-research" data-reveal>
   <div className="v3-section-heading"><div><p className="v3-kicker">RESEARCH</p><h2>Six connected problems.</h2></div><p>Each line of work has its own questions, methods and standards of evidence. The programme is not a claim that these problems have been solved.</p></div>
   <div className="v3-research-list">
    <a href="/research/general-intelligence"><span>01</span><div><h3>Representation and reasoning</h3><p>How systems encode a problem, form abstractions and select procedures for inference.</p></div><Arrow/></a>
    <a href="/research/general-intelligence"><span>02</span><div><h3>Learning and adaptation</h3><p>How capabilities are acquired, retained and transferred to unfamiliar tasks.</p></div><Arrow/></a>
    <a href="/research/general-intelligence"><span>03</span><div><h3>Memory and state</h3><p>How information is stored with its source, time, context and revision history.</p></div><Arrow/></a>
    <a href="/research/general-intelligence"><span>04</span><div><h3>Planning and control</h3><p>How a system chooses actions under uncertainty and responds to changing conditions.</p></div><Arrow/></a>
    <a href="/research/genesis-001"><span>05</span><div><h3>Scientific inquiry</h3><p>How hypotheses, experiments and independent checks can produce reproducible knowledge.</p></div><Arrow/></a>
    <a href="/research/exp-005"><span>06</span><div><h3>Reliable agency</h3><p>How authority, evidence and constraints should govern an action at the point it takes effect.</p></div><Arrow/></a>
   </div>
   <a className="v3-all-link" href="/research">Browse all research <Arrow/></a>
  </section>
  <section className="v3-position" data-reveal>
   <div><p className="v3-kicker">THE PUBLIC RECORD</p><h2>Claims should be traceable to work.</h2></div>
   <div><p>Research agendas describe questions. Specifications define proposed methods. Implementations show what runs. Experiments report what happened under stated conditions. Independent replication tests whether a result survives outside its original environment.</p><p>Vishn keeps these stages distinct. A prototype is not a demonstrated capability; a synthetic result is not evidence of performance in the world. Where work is incomplete, its status is stated.</p><div className="v3-links"><a href="/research">Research record <Arrow/></a><a href="/conjectures">Open conjectures <Arrow/></a><a href="/policy">Research policy <Arrow/></a></div></div>
  </section>
 </div>;
}
