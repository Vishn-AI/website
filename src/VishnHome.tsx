const studies = [
  { area:'AGENCY AND CONTROL', title:'The validation-to-effect gap in delegated action', summary:'A formal model of what must remain true between an agent’s decision and the moment an external system applies it. It separates conditional commit, fencing, idempotency and outcome verification—and states the assumptions each guarantee requires.', status:'Formal working paper · Confirmatory implementation and evaluation pending', href:'/research/decision-validity', image:'/artwork/decision-validity-editorial.svg', alt:'A decision moving through validation, a conditional effect boundary and independent verification.' },
  { area:'EVIDENCE AND PROVENANCE', title:'Evidence-bound decisions under delayed correction', summary:'A controlled simulation of records that arrive late, conflict with earlier assertions or are later corrected. It measures false authorisation alongside false blocking, showing why correctness cannot be read without the cost of conservative execution.', status:'Synthetic evaluation · 50,000 generated cases · Generator-dependent', href:'/research/evidence-bound-decisions', image:'/artwork/evidence-revision-editorial.svg', alt:'A layered evidence record with provenance, revision and a decision boundary.' },
  { area:'EVIDENCE AND PROVENANCE', title:'When many reports are only one source', summary:'A synthetic study of correlated reports and false corroboration. It examines how copied observations inflate apparent agreement, and whether grouping reports by shared origin produces a more faithful account of independent evidence.', status:'Synthetic study · 100 seeds · 300,000 generated cases', href:'/research/correlated-evidence', image:'/artwork/correlated-evidence-editorial.svg', alt:'Reports connected to shared upstream sources, distinguishing repetition from independent evidence.' }
];
const questions = [
  ['Representation','How can a system build a useful model of the world, preserve relationships and detect when its assumptions no longer fit?'],
  ['Evidence and memory','How should information retain its origin, authority, time and uncertainty as the underlying record changes?'],
  ['Learning and transfer','When does experience become a reusable method—and how can transfer be tested beyond familiar examples?'],
  ['Agency and control','What must remain true when reasoning becomes action, and how can the resulting state be independently established?']
];
const cycle = [
  ['Observe','Record the state of the world and the origin of each observation.'],
  ['Model','Make assumptions, uncertainty and competing explanations explicit.'],
  ['Derive','Turn a question into a formal claim or a falsifiable hypothesis.'],
  ['Experiment','Test against relevant baselines under controlled conditions.'],
  ['Verify','Recompute results and preserve the underlying evidence.'],
  ['Revise','Change the account when evidence demands it.']
];
function FieldPlate() {
  return <figure className="vishn-field-plate">
    <img src="/artwork/vishn-research-field.svg" alt="An original research plate exploring relations between observation, representation and state."/>
    <figcaption className="vishn-field-caption"><span>VISHN / RESEARCH IN INTELLIGENCE</span><span>CONCEPTUAL ARTWORK · NOT DATA</span></figcaption>
  </figure>;
}
export function VishnHome() {
  return <div className="vishn-home">
    <section className="vishn-home-hero">
      <div className="vishn-home-kicker"><span>INDEPENDENT RESEARCH AND ENGINEERING</span><span>MATHEMATICS · COMPUTATION · INTELLIGENCE</span></div>
      <div className="vishn-home-hero-grid">
        <div className="vishn-home-copy">
          <p className="vishn-eyebrow">VISHN</p>
          <h1>Research for intelligence that can reason, learn and act reliably.</h1>
          <p className="vishn-home-deck">Vishn is an independent research initiative developing mathematical and computational foundations for intelligent systems: how they represent the world, form and revise knowledge, learn methods that transfer, and act under changing conditions.</p>
          <p className="vishn-home-detail">Our work connects formal models, implemented systems and controlled experiments. We distinguish a proposition from a result, a simulation from deployment, and a promising mechanism from a demonstrated capability. The evidence—and its limits—belongs in the publication.</p>
          <div className="vishn-home-actions">
            <a className="vishn-button-primary" href="/research">Explore the research <span aria-hidden="true">↗</span></a>
            <a className="vishn-text-link" href="/company">About Vishn</a>
          </div>
        </div>
        <FieldPlate/>
      </div>
      <div className="vishn-home-footline"><span>FORMAL QUESTIONS</span><span>CONTROLLED EVIDENCE</span><span>EXPLICIT LIMITATIONS</span></div>
    </section>
    <section className="vishn-thesis-band">
      <div className="vishn-section-label">THE CENTRAL PROBLEM</div>
      <div className="vishn-thesis-content">
        <h2>A plausible answer is not yet a reliable act.</h2>
        <p>An intelligent system must do more than produce a convincing response. It must preserve the provenance of what it knows, recognise uncertainty, revise its account when evidence changes, and establish whether an action had the intended effect. These problems meet at the boundary between intelligence and the world it is asked to change.</p>
      </div>
    </section>
    <section className="vishn-research-section" id="research">
      <div className="vishn-section-heading">
        <div><p className="vishn-eyebrow">SELECTED RESEARCH</p><h2>Three questions, examined in depth.</h2></div>
        <p>Three primary investigations form the current public research record. Their methods differ; their evidential boundaries are stated plainly. None is presented as a result beyond what its protocol supports.</p>
      </div>
      <div className="vishn-study-list">
        {studies.map((study,index)=><article className="vishn-study-card" key={study.title}>
          <a className="vishn-study-image" href={study.href}><img src={study.image} alt={study.alt}/><span>0{index+1}</span></a>
          <div className="vishn-study-meta"><span>PRIMARY PAPER</span><span>{study.area}</span></div>
          <div className="vishn-study-copy"><h3><a href={study.href}>{study.title}</a></h3><p>{study.summary}</p><div className="vishn-study-status">{study.status}</div><a className="vishn-study-read" href={study.href}>Read the paper <span aria-hidden="true">↗</span></a></div>
        </article>)}
      </div>
      <div className="vishn-research-all"><a href="/research">View all research <span aria-hidden="true">↗</span></a></div>
    </section>
    <section className="vishn-questions-section">
      <div className="vishn-section-heading">
        <div><p className="vishn-eyebrow">AREAS OF INVESTIGATION</p><h2>Four connected foundations.</h2></div>
        <p>Representation shapes what can be reasoned about. Evidence shapes what can be learned. Learning shapes what can transfer. Control determines whether a decision remains valid when it reaches the world.</p>
      </div>
      <div className="vishn-question-grid">{questions.map(([title,copy],index)=><article key={title}><span>0{index+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>
    <section className="vishn-method-section">
      <div className="vishn-method-heading"><p className="vishn-eyebrow">RESEARCH METHOD</p><h2>From a precise question to a result another person can inspect.</h2></div>
      <div className="vishn-cycle-list">{cycle.map(([name,detail],index)=><article key={name}><span>0{index+1}</span><h3>{name}</h3><p>{detail}</p></article>)}</div>
      <p className="vishn-method-note">A convincing demonstration is not a general result. A result is only as strong as its assumptions, protocol, baselines, analysis and independent reproduction.</p>
    </section>
    <section className="vishn-integrity-band">
      <div><p className="vishn-eyebrow">RESEARCH INTEGRITY</p><h2>We publish the boundary of what we know.</h2></div>
      <div><p>We distinguish hypotheses, formal arguments, implemented systems, synthetic evaluations and independent replications. We report limitations and negative results. We do not describe a capability as achieved because its architecture has been proposed or its demonstration has succeeded.</p><a href="/policy">Read our research standard <span aria-hidden="true">↗</span></a></div>
    </section>
    <section className="vishn-closing"><p className="vishn-eyebrow">VISHN / RESEARCH</p><h2>Hard questions. Explicit methods. Evidence that can be examined.</h2><a href="/research">Enter the research programme <span aria-hidden="true">↗</span></a></section>
  </div>;
}