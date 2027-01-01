const studies = [
  { area:'AGENCY & CONTROL', title:'Decision validity at the boundary of action', summary:'A formal account of the gap between checking an operation and the moment it takes effect. It separates validity, conditional commit, duplicate suppression and independent verification.', status:'Formal model · Confirmatory evaluation not yet completed', href:'/research/exp-005', image:'/artwork/exp-005-validity-boundary.svg', alt:'A formal illustration of a decision moving through validation, conditional commit and independent verification.' },
  { area:'EVIDENCE & PROVENANCE', title:'Evidence-bound decisions under delayed correction', summary:'A controlled simulation of decisions whose supporting records may arrive late, be corrected or be superseded. It examines the trade-off between false authorisation and conservative blocking.', status:'Synthetic experiment · Conclusions limited to the stated generator', href:'/research/exp-002', image:'/artwork/exp-002-evidence-bound.svg', alt:'A layered evidence record showing provenance, revision and a decision boundary.' },
  { area:'EVIDENCE & PROVENANCE', title:'When many reports are only one source', summary:'A synthetic study of correlated evidence. It tests how copied reports distort aggregation, and when provenance-aware grouping better reflects the number of genuinely independent observations.', status:'Synthetic study · 100 seeds · 300,000 generated cases', href:'/research/exp-004', image:'/artwork/exp-004-correlated-evidence.svg', alt:'Evidence reports grouped by shared upstream origins.' }
];
const questions = [
  ['Representation','How can a system build useful models of the world, preserve relationships and recognise when its assumptions no longer fit?'],
  ['Evidence and memory','How should information retain its source, authority, timing and uncertainty as the underlying record changes?'],
  ['Learning and transfer','When does experience become a reusable method that remains reliable on unfamiliar problems?'],
  ['Agency and control','What must remain true when reasoning becomes action—and how can the resulting state be established?']
];
const cycle = [
  ['Observe','Preserve the state of the world and the origin of each observation.'],
  ['Model','Make assumptions, uncertainty and competing explanations explicit.'],
  ['Derive','Turn a question into a formal claim or a falsifiable hypothesis.'],
  ['Experiment','Test it against relevant baselines under controlled conditions.'],
  ['Verify','Check the result independently and retain the underlying record.'],
  ['Revise','Change the account when evidence demands it.']
];
function FieldPlate() {
  return <figure className="vishn-field-plate">
    <img src="/artwork/intelligence-emergence.svg" alt="Original scientific artwork: separate observations resolving into a structured model."/>
    <figcaption className="vishn-field-caption"><span>VISHN / INTELLIGENCE AS A SYSTEM</span><span>CONCEPTUAL ARTWORK · NOT DATA</span></figcaption>
  </figure>;
}
export function VishnHome() {
  return <div className="vishn-home">
    <section className="vishn-home-hero">
      <div className="vishn-home-kicker"><span>INDEPENDENT RESEARCH IN INTELLIGENCE</span><span>MATHEMATICS · COMPUTATION · SYSTEMS</span></div>
      <div className="vishn-home-hero-grid">
        <div className="vishn-home-copy">
          <p className="vishn-eyebrow">VISHN</p>
          <h1>Intelligence is more than a model. It is the system that learns, reasons and acts.</h1>
          <p className="vishn-home-deck">Vishn is an independent research effort investigating the mechanisms behind intelligent behaviour—and the principles that make those mechanisms dependable.</p>
          <p className="vishn-home-detail">We work across mathematics, computer science and experimental systems to understand how machines represent the world, learn from evidence, transfer knowledge and act under changing conditions. We develop formal accounts, build working systems and test specific claims. The aim is not to make intelligence look convincing. It is to understand what makes it work.</p>
          <div className="vishn-home-actions">
            <a className="vishn-button-primary" href="/research">Explore the research <span aria-hidden="true">↗</span></a>
            <a className="vishn-text-link" href="/company">About Vishn</a>
          </div>
        </div>
        <FieldPlate/>
      </div>
      <div className="vishn-home-footline"><span>FORMAL QUESTIONS</span><span>EXPERIMENTAL EVIDENCE</span><span>OPEN LIMITATIONS</span></div>
    </section>

    <section className="vishn-thesis-band">
      <div className="vishn-section-label">THE RESEARCH QUESTION</div>
      <div className="vishn-thesis-content">
        <h2>What would it take for an intelligent system to remain useful when the world changes?</h2>
        <p>It must do more than produce a plausible answer. It must preserve context, distinguish evidence from assumption, learn methods that transfer, recognise uncertainty and establish whether its actions had the intended effect. These are not separate finishing touches. They are central problems in the study of intelligence.</p>
      </div>
    </section>

    <section className="vishn-research-section" id="research">
      <div className="vishn-section-heading">
        <div><p className="vishn-eyebrow">SELECTED RESEARCH</p><h2>Three questions, examined in depth.</h2></div>
        <p>Each paper makes a different kind of contribution. A formal model is not an empirical result; a synthetic experiment is not a deployment study. We state the distinction because the evidence matters more than the claim.</p>
      </div>
      <div className="vishn-study-list">
        {studies.map((study,index)=><article className="vishn-study-card" key={study.title}>
          <a className="vishn-study-image" href={study.href}><img src={study.image} alt={study.alt}/><span>0{index+1}</span></a>
          <div className="vishn-study-meta"><span>SELECTED PAPER</span><span>{study.area}</span></div>
          <div className="vishn-study-copy"><h3><a href={study.href}>{study.title}</a></h3><p>{study.summary}</p><div className="vishn-study-status">{study.status}</div><a className="vishn-study-read" href={study.href}>Read the paper <span aria-hidden="true">↗</span></a></div>
        </article>)}
      </div>
      <div className="vishn-research-all"><a href="/research">View the research programme <span aria-hidden="true">↗</span></a></div>
    </section>

    <section className="vishn-questions-section">
      <div className="vishn-section-heading">
        <div><p className="vishn-eyebrow">AREAS OF INVESTIGATION</p><h2>Four connected foundations.</h2></div>
        <p>Intelligence is not one isolated capability. Representation shapes what can be reasoned about; evidence shapes what can be learned; learning shapes what can transfer; control determines whether a decision remains valid when it reaches the world.</p>
      </div>
      <div className="vishn-question-grid">{questions.map(([title,copy],index)=><article key={title}><span>0{index+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <section className="vishn-method-section">
      <div className="vishn-method-heading"><p className="vishn-eyebrow">HOW WE WORK</p><h2>From a precise question to a result another person can inspect.</h2></div>
      <div className="vishn-cycle-list">{cycle.map(([name,detail],index)=><article key={name}><span>0{index+1}</span><h3>{name}</h3><p>{detail}</p></article>)}</div>
      <p className="vishn-method-note">A convincing demonstration is not a general result. A result is only as strong as its assumptions, protocol, baselines, analysis and replication.</p>
    </section>

    <section className="vishn-integrity-band">
      <div><p className="vishn-eyebrow">RESEARCH INTEGRITY</p><h2>We publish the boundary of what we know.</h2></div>
      <div><p>We distinguish hypotheses, formal arguments, implemented systems, synthetic evaluations and independent replications. We report limitations and negative results. We do not describe a capability as achieved because its architecture has been proposed or its demo has succeeded.</p><a href="/policy">Read our research standard <span aria-hidden="true">↗</span></a></div>
    </section>

    <section className="vishn-closing"><p className="vishn-eyebrow">VISHN / RESEARCH</p><h2>The work begins with a question worth answering.</h2><a href="/research">Enter the research programme <span aria-hidden="true">↗</span></a></section>
  </div>;
}
