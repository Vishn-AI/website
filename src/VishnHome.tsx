const studies = [
  { code:'FORMAL ANALYSIS', area:'AGENCY & CONTROL', title:'Decision validity at the boundary of action', summary:'A formal model of the interval between validating an operation and its external effect. It separates validity predicates, conditional commit, duplicate suppression and postcondition verification.', status:'Formal model · Confirmatory concurrency evaluation pending', href:'/research/exp-005', image:'/artwork/exp-005-validity-boundary.svg', alt:'A schematic of validation, a conditional effect boundary and independent verification.' },
  { code:'SYNTHETIC EVALUATION', area:'EVIDENCE & PROVENANCE', title:'Evidence-bound decisions under delayed correction', summary:'A synthetic mechanism study of records that may arrive late, be revised or be superseded. It examines whether binding a decision to its supporting evidence changes false authorisation and the cost of conservative blocking.', status:'Synthetic evaluation · Assumptions and scope stated in paper', href:'/research/exp-002', image:'/artwork/exp-002-evidence-bound.svg', alt:'A layered evidence record with provenance and revision relationships.' },
  { code:'SYNTHETIC STUDY', area:'EVIDENCE & PROVENANCE', title:'Correlated evidence and false independence', summary:'A controlled simulation of evidence reports that share upstream origins. It compares record-level aggregation with provenance-aware grouping and measures when duplicated testimony distorts a decision.', status:'Synthetic study · 100 seeds · 300,000 generated cases', href:'/research/exp-004', image:'/artwork/exp-004-correlated-evidence.svg', alt:'Evidence records grouped by their shared upstream sources.' }
];

const questions = [
  ['01','Representation','What structure lets a system build useful models, preserve relations and recognise when its assumptions no longer fit?'],
  ['02','Evidence and memory','How should information retain its origin, timing, authority and uncertainty as the underlying world changes?'],
  ['03','Learning and transfer','When does experience become a reusable procedure that survives unfamiliar inputs and new compositions?'],
  ['04','Agency and control','What must remain true when a decision becomes an external action—and how can the resulting state be established?']
];
const cycle = [
  ['Observe','Record state and preserve provenance.'],
  ['Interpret','Resolve context and make uncertainty explicit.'],
  ['Hypothesise','Compare explanations that could be wrong in different ways.'],
  ['Test','Design a bounded, reproducible experiment.'],
  ['Verify','Check the outcome independently.'],
  ['Revise','Retain failures and update the account.']
];

function FieldPlate() {
  return <figure className="vishn-field-plate">
    <img src="/artwork/intelligence-emergence.svg" alt="A scientific illustration showing separate observations resolving into a structured model."/>
    <figcaption className="vishn-field-caption"><span>VISHN / REPRESENTATION STUDY 001</span><span>ILLUSTRATIVE RESEARCH ARTWORK · NOT DATA</span></figcaption>
  </figure>;
}

export function VishnHome() {
  return <div className="vishn-home">
    <section className="vishn-home-hero">
      <div className="vishn-home-kicker"><span>INDEPENDENT RESEARCH IN INTELLIGENCE</span><span>MATHEMATICS · COMPUTATION · SYSTEMS</span></div>
      <div className="vishn-home-hero-grid">
        <div className="vishn-home-copy">
          <p className="vishn-eyebrow">AN INDEPENDENT RESEARCH AND ENGINEERING EFFORT</p>
          <h1>Intelligence is not a single capability. It is a system of mechanisms.</h1>
          <p className="vishn-home-deck">Vishn investigates how intelligent systems form models, learn from evidence, reason across unfamiliar problems and act reliably in a changing world.</p>
          <p className="vishn-home-detail">Vishn is an independent research and engineering effort devoted to understanding the mechanisms that make intelligence possible—and the conditions under which those mechanisms remain dependable. We work across mathematical models, computational systems and controlled experiments. Our aim is not to make claims about intelligence by appearance, but to identify mechanisms, test them under explicit conditions and publish what the evidence can support.</p>
          <div className="vishn-home-actions">
            <a className="vishn-button-primary" href="/research">Explore the research <span aria-hidden="true">↗</span></a>
            <a className="vishn-text-link" href="/company">About Vishn</a>
          </div>
        </div>
        <FieldPlate/>
      </div>
      <div className="vishn-home-footline"><span>RESEARCH BEFORE CLAIMS</span><span>FORMALISM · EXPERIMENT · REPRODUCIBILITY</span><span>EST. 2026</span></div>
    </section>

    <section className="vishn-thesis-band">
      <div className="vishn-section-label">THE CENTRAL QUESTION</div>
      <div className="vishn-thesis-content">
        <h2>What makes an intelligent system dependable beyond the moment it produces an answer?</h2>
        <p>It must preserve the right information, recognise what it does not know, learn procedures that transfer, and remain accountable when reasoning becomes action. These are connected problems. We investigate them as such.</p>
      </div>
    </section>

    <section className="vishn-research-section" id="research">
      <div className="vishn-section-heading">
        <div><p className="vishn-eyebrow">SELECTED RESEARCH</p><h2>Three investigations. A clear account of the evidence.</h2></div>
        <p>The programme is deliberately narrow. Each paper states its question, method, result and limits. We will make stronger claims only when the work supports them.</p>
      </div>
      <div className="vishn-study-list">
        {studies.map((study,index)=><article className="vishn-study-card" key={study.code}>
          <a className="vishn-study-image" href={study.href}><img src={study.image} alt={study.alt}/><span>0{index+1}</span></a>
          <div className="vishn-study-meta"><span>{study.code}</span><span>{study.area}</span></div>
          <div className="vishn-study-copy"><h3><a href={study.href}>{study.title}</a></h3><p>{study.summary}</p><div className="vishn-study-status">{study.status}</div><a className="vishn-study-read" href={study.href}>Read the paper <span aria-hidden="true">↗</span></a></div>
        </article>)}
      </div>
      <div className="vishn-research-all"><a href="/research">View the research programme <span aria-hidden="true">↗</span></a></div>
    </section>

    <section className="vishn-questions-section">
      <div className="vishn-section-heading">
        <div><p className="vishn-eyebrow">AREAS OF INVESTIGATION</p><h2>Separate mechanisms. Interdependent questions.</h2></div>
        <p>Progress in one area can expose a limitation in another. A representation that cannot preserve provenance is not enough for evidence-sensitive reasoning; a learned procedure that cannot be verified is not enough for reliable action.</p>
      </div>
      <div className="vishn-question-grid">{questions.map(([number,title,copy])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <section className="vishn-method-section">
      <div className="vishn-method-heading"><p className="vishn-eyebrow">HOW WE WORK</p><h2>A research cycle with no hidden step between idea and evidence.</h2></div>
      <div className="vishn-cycle-list">{cycle.map(([name,detail],index)=><article key={name}><span>0{index+1}</span><h3>{name}</h3><p>{detail}</p></article>)}</div>
      <p className="vishn-method-note">A result is only as strong as its assumptions, protocol, comparison and replication. A design is not an experiment. An experiment is not a general capability claim.</p>
    </section>

    <section className="vishn-integrity-band">
      <div><p className="vishn-eyebrow">A STANDARD OF EVIDENCE</p><h2>We will not describe a capability as achieved because its architecture has been written down.</h2></div>
      <div><p>We distinguish formal arguments, implemented systems, synthetic evaluations, external evaluations and independent replications. Negative results remain part of the record. Uncertainty is reported rather than edited out.</p><a href="/policy">Read the research standard <span aria-hidden="true">↗</span></a></div>
    </section>

    <section className="vishn-closing"><p className="vishn-eyebrow">VISHN / RESEARCH</p><h2>Begin with the question. Follow the evidence.</h2><a href="/research">Enter the research programme <span aria-hidden="true">↗</span></a></section>
  </div>;
}
