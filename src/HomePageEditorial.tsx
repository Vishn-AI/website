const papers = [
  { kind: 'FORMAL MODEL', title: 'The validation-to-effect gap in delegated action', href: '/research/decision-validity', description: 'When does an operation remain justified at the instant it takes effect?' },
  { kind: 'SYNTHETIC STUDY', title: 'Evidence-bound decisions under delayed correction', href: '/research/evidence-bound-decisions', description: 'What changes when the evidence supporting a decision is corrected later?' },
  { kind: 'SYNTHETIC STUDY', title: 'When many reports are only one source', href: '/research/correlated-evidence', description: 'How should a system reason when apparent corroboration shares one origin?' }
];

export function HomePageEditorial() {
  return <div className="vh-home-rebuilt">
    <header className="vh-home-hero">
      <p className="vh-home-eyebrow">VISHN / RESEARCH AND ENGINEERING</p>
      <h1 className="vh-home-truth">An intelligence must know when the grounds for its decisions have changed.</h1>
      <p className="vh-home-introduction">Vishn's long-term purpose is to develop the mathematical and computational foundations of increasingly general intelligence. The work we can demonstrate today is narrower: representing changing state, tracing the evidence behind a decision, detecting when that evidence is no longer sufficient, and checking what happened after an action.</p>
      <p className="vh-home-introduction vh-home-institution">We have not built superintelligence. We are building and testing specific capabilities that more capable systems will need—and publishing the limits of what each result establishes.</p>
    </header>

    <figure className="vh-home-image">
      <img src="/artwork/decision-validity-plate.svg" alt="A research figure showing evidence, authority and resource state converging on a conditional commit boundary, followed by independent verification." loading="eager" decoding="async" />
      <figcaption><span>THE VALIDITY BOUNDARY</span><span>Evidence, authority and state must still agree when an action takes effect.</span></figcaption>
    </figure>

    <section className="vh-home-statement">
      <p className="vh-home-statement-label">THE PROBLEM</p>
      <div className="vh-home-statement-copy">
        <h2>Today's systems can produce an answer. Can they keep its justification intact?</h2>
        <p>A system may act on a record that has since changed, rely on several reports copied from one source, or treat an attempted action as a successful outcome. These are not abstract concerns. They are failures of state, evidence and verification. Vishn studies them as computational problems.</p>
      </div>
    </section>

    <section className="vh-home-research-engineering">
      <p className="vh-home-label">THE CURRENT RESEARCH PROGRAMME</p>
      <div className="vh-re-grid">
        <article><span className="vh-re-number">01</span><div><h2>Preserve the basis of a decision.</h2><p>Bind actions to versioned evidence, authority, policy and preconditions. Recheck them at the point where an operation takes effect.</p><a href="/research/decision-validity">Read the formal model <span aria-hidden="true">↗</span></a></div></article>
        <article><span className="vh-re-number">02</span><div><h2>Know when evidence is not independent.</h2><p>Track corrections, source histories and shared origins so repeated reports are not mistaken for independent confirmation.</p><a href="/research">Read the studies <span aria-hidden="true">↗</span></a></div></article>
      </div>
    </section>

    <section className="vh-home-latest">
      <div className="vh-home-latest-heading"><p className="vh-home-label">THREE CURRENT PAPERS</p><a href="/research">All research <span aria-hidden="true">↗</span></a></div>
      {papers.map((paper,index)=><a className="vh-home-latest-item" href={paper.href} key={paper.href}><span>{String(index+1).padStart(2,'0')} · {paper.kind}</span><strong>{paper.title}</strong><span>Read paper ↗</span></a>)}
    </section>

    <section className="vh-home-standard">
      <p className="vh-home-label">THE LONG-TERM QUESTION</p>
      <p>Superintelligence is not a slogan or a capability we claim to possess. It is the long-horizon research objective. Progress toward it requires systems that can represent the world, discover and test abstractions, learn beyond fixed examples, correct their own errors and act under constraints. Our present studies address only a small part of that programme.</p>
      <a href="/research">See what we have actually studied <span aria-hidden="true">↗</span></a>
    </section>
  </div>;
}
