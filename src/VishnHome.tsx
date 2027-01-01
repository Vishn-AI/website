const studies = [
  { area: 'AGENCY AND CONTROL', title: 'The validation-to-effect gap', summary: 'A formal account of what must remain true between authorising an operation and the moment it changes an external system. It separates conditional commit, fencing, idempotency and outcome verification, and states the assumptions each guarantee requires.', status: 'Formal model · Confirmatory implementation pending', href: '/research/decision-validity', image: '/artwork/decision-validity-editorial.svg', alt: 'A technical illustration of validation, an effect boundary and independent verification.' },
  { area: 'EVIDENCE AND PROVENANCE', title: 'Decisions under delayed correction', summary: 'A controlled simulation of records that arrive late, conflict with earlier assertions or are later corrected. It measures false authorisation alongside false blocking, making the cost of conservative decisions visible.', status: 'Synthetic evaluation · Generator-dependent', href: '/research/evidence-bound-decisions', image: '/artwork/evidence-revision-editorial.svg', alt: 'A visual study of evidence provenance and revision.' },
  { area: 'EVIDENCE AND PROVENANCE', title: 'When many reports are one source', summary: 'A synthetic study of correlated reports and false corroboration. It asks whether grouping observations by shared origin produces a more faithful account than treating every report as independent.', status: 'Synthetic study · 100 seeds · 300,000 generated cases', href: '/research/correlated-evidence', image: '/artwork/correlated-evidence-editorial.svg', alt: 'A visual study of reports connected to common upstream sources.' }
];
const areas = [
  ['Representation', 'How can a system construct useful models of the world, preserve relationships and recognise when its assumptions no longer fit?'],
  ['Evidence and memory', 'How should information retain its origin, authority, time and uncertainty as the underlying record changes?'],
  ['Learning and transfer', 'When does experience become a reusable method, and how can transfer be tested beyond familiar examples?'],
  ['Agency and control', 'What must remain true when reasoning becomes action, and how can the resulting state be independently established?']
];
export function VishnHome() {
  return <div className="vishn-home editorial-home">
    <section className="editorial-home-hero">
      <div className="editorial-overline"><span>VISHN</span><span>INDEPENDENT RESEARCH IN INTELLIGENCE</span></div>
      <div className="editorial-hero-grid">
        <div className="editorial-hero-copy">
          <p className="editorial-eyebrow">MATHEMATICS · COMPUTATION · INTELLIGENCE</p>
          <h1>Intelligence must do more than produce an answer. It must know why, learn what holds, and act on what is true.</h1>
          <p className="editorial-lead">Vishn is an independent research and engineering initiative investigating the foundations of reliable intelligence: representation, reasoning, learning, memory and action.</p>
          <p className="editorial-body">We develop formal models, implement mechanisms and test them under controlled conditions. We publish what the evidence supports, identify what remains uncertain, and treat reproducibility as part of the result.</p>
          <div className="editorial-actions"><a className="editorial-primary-link" href="/research">Explore the research <span aria-hidden="true">↗</span></a><a className="editorial-secondary-link" href="/company">About Vishn</a></div>
        </div>
        <figure className="editorial-hero-art">
          <img src="/artwork/vishn-research-field.svg" alt="An original geometric study of interacting representations, evidence and state." />
          <figcaption><span>VISHN / RESEARCH</span><span>CONCEPTUAL STUDY</span></figcaption>
        </figure>
      </div>
      <div className="editorial-principles"><span>FORMAL QUESTIONS</span><span>CONTROLLED EVIDENCE</span><span>REPRODUCIBLE METHODS</span></div>
    </section>
    <section className="editorial-thesis">
      <p className="editorial-eyebrow">THE CENTRAL PROBLEM</p>
      <div><h2>A convincing response is not proof of understanding. A successful call is not proof of a correct action.</h2><p>Intelligent systems operate across changing information and external state. Reliability depends on the quality of their models, the provenance of their evidence, their ability to revise conclusions, and the guarantees available when decisions become effects.</p></div>
    </section>
    <section className="editorial-papers" id="research">
      <div className="editorial-section-heading"><div><p className="editorial-eyebrow">SELECTED RESEARCH</p><h2>Three investigations. Clearly bounded claims.</h2></div><p>Our current public research record concentrates on decision validity and the structure of evidence. Each paper distinguishes formal implications, synthetic findings and work that remains to be tested.</p></div>
      <div className="editorial-paper-list">{studies.map((paper, i) => <article className="editorial-paper" key={paper.href}>
        <a className="editorial-paper-art" href={paper.href}><img src={paper.image} alt={paper.alt}/></a>
        <div className="editorial-paper-copy"><p className="editorial-paper-meta"><span>0{i + 1}</span><span>{paper.area}</span></p><h3><a href={paper.href}>{paper.title}</a></h3><p>{paper.summary}</p><p className="editorial-paper-status">{paper.status}</p><a className="editorial-read-link" href={paper.href}>Read the paper <span aria-hidden="true">↗</span></a></div>
      </article>)}</div>
      <a className="editorial-all-link" href="/research">View the research programme <span aria-hidden="true">↗</span></a>
    </section>
    <section className="editorial-areas">
      <div className="editorial-section-heading"><div><p className="editorial-eyebrow">AREAS OF INVESTIGATION</p><h2>Four foundations, one connected problem.</h2></div><p>These questions cannot be solved in isolation. Representation shapes reasoning; evidence shapes learning; learning shapes what can transfer; control determines whether a decision remains valid in the world.</p></div>
      <div className="editorial-area-grid">{areas.map(([name, description], i) => <article key={name}><span>0{i + 1}</span><h3>{name}</h3><p>{description}</p></article>)}</div>
    </section>
    <section className="editorial-method">
      <div><p className="editorial-eyebrow">HOW WE WORK</p><h2>From a precise question to a result another person can inspect.</h2></div>
      <div className="editorial-method-copy"><p>We state the claim before the test. We define the assumptions, compare against credible baselines, preserve the protocol and report negative results. A formal proof, a synthetic experiment and a deployed system answer different questions; we do not present one as another.</p><a href="/policy">Read our research standard <span aria-hidden="true">↗</span></a></div>
    </section>
  </div>;
}
