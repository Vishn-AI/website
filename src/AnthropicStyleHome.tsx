const Arrow=()=> <span aria-hidden="true" className="finish-arrow">↗</span>;

const studies=[
 {id:'01',type:'REPRESENTATION',title:'A world that changes',text:'How should a system preserve state, source lineage and uncertainty as observations conflict or expire?',image:'/artwork/field-memory.svg',alt:'Layered temporal fields and a network of observations.',href:'/research#directions'},
 {id:'02',type:'DECISION & CONTROL',title:'A decision under constraints',text:'How can a system distinguish what is possible, what is permitted and what remains justified at the point of action?',image:'/artwork/decision-geometry.svg',alt:'Geometric construction of intersecting constraints and an admissible region.',href:'/research#directions'},
 {id:'03',type:'VERIFICATION',title:'An outcome that can be checked',text:'What independent evidence is sufficient to establish that an operation achieved its intended postcondition?',image:'/artwork/verification-lattice.svg',alt:'A branching verification lattice with return paths and outcome checks.',href:'/research#evaluation'}
];

export function AnthropicStyleHome(){
 return <div className="finish-home">
  <section className="fh-hero">
   <div className="fh-hero-top">
    <div className="fh-hero-copy">
     <p className="fh-kicker">VISHN — INDEPENDENT RESEARCH & ENGINEERING</p>
     <h1>Intelligence should be understood by what it <em>can demonstrate.</em></h1>
    </div>
    <div className="fh-hero-aside">
     <p>Intelligence is changing what people can do. Understanding how it works—and where it fails—is now a practical scientific and engineering question. Vishn is an independent research and engineering company studying intelligent systems through mathematics, implementation and evaluation.</p>
     <a className="fh-text-link" href="/research">Explore the research <Arrow/></a>
    </div>
   </div>
   <figure className="fh-hero-plate">
    <img src="/artwork/armillary-state.svg" alt="An original armillary study of nested state spaces, intersecting orbital planes and geometric invariants."/>
    <figcaption><span>FIG. 01 / NESTED REPRESENTATIONS</span><span>STATE · DYNAMICS · INVARIANCE</span></figcaption>
    <div className="fh-plate-index" aria-hidden="true">V / R—001</div>
   </figure>
   <div className="fh-hero-rule"><span>MATHEMATICAL FOUNDATIONS</span><span>EXECUTABLE SYSTEMS</span><span>REPRODUCIBLE EVIDENCE</span></div>
  </section>

  <section className="fh-thesis">
   <div className="fh-section-label">THE QUESTION</div>
   <div className="fh-thesis-copy"><h2>What can an intelligent system reliably know, decide and do?</h2><p>Fluent answers are not enough. A system must distinguish observation from inference, retain where information came from, recognise when conditions have changed and check the consequences of its actions. These are separate technical problems. Their interaction is the subject of our work.</p></div>
  </section>

  <section className="fh-feature">
   <div className="fh-feature-meta"><span>VISHN-R001 / CONTROL STUDY</span><span>EXECUTED SYNTHETIC EVALUATION</span></div>
   <div className="fh-feature-body">
    <div className="fh-feature-copy">
     <p className="fh-kicker">A REPRODUCIBLE STUDY</p>
     <h2>Can a system learn from an intervention without mistaking correlation for success?</h2>
     <p>VISHN-R001 tests a bounded controller in a synthetic environment. It applies a candidate intervention, checks the resulting state independently and retains a correction only when the specified postcondition is observed.</p>
     <div className="fh-result-row"><div><strong>9,000</strong><span>SIMULATED EPISODES</span></div><div><strong>30</strong><span>RANDOM SEEDS</span></div><div><strong>100%</strong><span>RECOVERY IN THIS SETUP</span></div></div>
     <p className="fh-caveat">The environment is stationary, noiseless and deliberately small. The result supports only this tested setup; it does not establish general causal reasoning or performance in other environments.</p>
     <a className="fh-text-link" href="/research#programmes">Read the protocol and limitations <Arrow/></a>
    </div>
    <figure className="fh-feature-art"><img src="/artwork/research-intervention-study.svg" alt="A controlled intervention path and independently observed state transition."/></figure>
   </div>
  </section>

  <section className="fh-current">
   <div className="fh-current-copy">
    <p className="fh-kicker">CURRENT FOCAL STUDY / EXP-005 · G0</p>
    <h2>When does a validated decision become stale?</h2>
    <p>Evidence and authority can change after a system checks them but before an operation takes effect. EXP-005 defines this interval and examines which guarantees remain when the target cannot enforce the original conditions atomically.</p>
    <a className="fh-text-link" href="/research/exp-005">Read the working paper <Arrow/></a>
   </div>
   <figure className="fh-current-art"><img src="/artwork/validation-to-effect-gap.svg" alt="Conceptual timeline showing validation, an intervening change and an external effect."/><figcaption>EXP-005 / CONCEPTUAL MODEL — NOT EXPERIMENTAL DATA</figcaption></figure>
  </section>

  <section className="fh-directions">
   <div className="fh-section-head"><div><p className="fh-kicker">RESEARCH DIRECTIONS</p><h2>Questions before conclusions.</h2></div><a href="/research">All research <Arrow/></a></div>
   <div className="fh-study-grid">{studies.map(s=><article className="fh-study" key={s.id}>
    <a className="fh-study-image" href={s.href}><img src={s.image} alt={s.alt} loading="lazy"/><span>{s.id}</span></a>
    <p className="fh-study-type">{s.type}</p><h3>{s.title}</h3><p>{s.text}</p><a className="fh-study-link" href={s.href}>Explore the programme <Arrow/></a>
   </article>)}</div>
  </section>

  <section className="fh-systems">
   <figure className="fh-systems-art"><img src="/artwork/research-kernel-loop.svg" alt="A bounded research kernel represented as a closed loop of planning, execution and verification."/></figure>
   <div className="fh-systems-copy"><p className="fh-kicker">FROM RESEARCH TO ENGINEERING</p><h2>Mechanisms should survive contact with reality.</h2><p>Our applied systems translate research into bounded workflows. They preserve source context, expose uncertainty and produce work that can be reviewed. Capabilities are described at the level implemented—not the level imagined.</p><a className="fh-text-link" href="/product">Explore the product <Arrow/></a></div>
  </section>

  <section className="fh-principles">
   <div><p className="fh-kicker">HOW WE WORK</p><h2>Ask difficult questions. Make claims that the evidence can carry.</h2></div>
   <div className="fh-principle-list">
    <article><span>01</span><div><h3>Specify before testing</h3><p>State the hypothesis, assumptions, baselines and failure conditions before interpreting an outcome.</p></div></article>
    <article><span>02</span><div><h3>Build what can be inspected</h3><p>Publish implementations, test fixtures and evaluation procedures where disclosure is appropriate.</p></div></article>
    <article><span>03</span><div><h3>Report the boundary</h3><p>Separate synthetic results from operational evidence. Preserve negative findings, limitations and unresolved questions.</p></div></article>
   </div>
  </section>
  <section className="fh-end"><p className="fh-kicker">VISHN / OPEN RESEARCH</p><h2>The work is open to examination.</h2><p>Research questions, working papers and implemented systems are available for inspection.</p><div><a href="/research">Research index <Arrow/></a><a href="/company">About Vishn <Arrow/></a></div></section>
 </div>;
}
