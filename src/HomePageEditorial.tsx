const Arrow = () => <span aria-hidden="true" className="v-arrow">↗</span>;

export function HomePageEditorial() {
  return <div className="v-editorial-page v-home-editorial">
    <header className="ve-home-hero">
      <div className="ve-home-copy">
        <p className="ve-kicker">VISHN / RESEARCH AND ENGINEERING</p>
        <h1>Building a deeper account of intelligence.</h1>
        <p className="ve-deck">We study how intelligent systems represent the world, reason from evidence, learn from experience and act with care.</p>
        <p className="ve-body">Vishn is an independent research and engineering initiative. We move between mathematical ideas, working systems and experiments designed to show what holds—and what does not.</p>
        <div className="ve-actions"><a className="ve-link ve-link-solid" href="/research">Explore the research <Arrow/></a><a className="ve-link" href="/company">About Vishn <Arrow/></a></div>
      </div>
      <figure className="ve-hero-figure">
        <img src="/editorial/intelligence-field.svg" alt="An original editorial study of interconnected forms, structures and patterns."/>
        <figcaption><span>VISHN / INTELLIGENCE</span><span>FIELD STUDY 01</span></figcaption>
      </figure>
    </header>

    <section className="ve-introduction">
      <div className="ve-section-label"><p className="ve-kicker">THE QUESTION</p><span>01 — 03</span></div>
      <div className="ve-introduction-copy">
        <h2>What would it take for a system to understand enough to do more than respond?</h2>
        <p>It must form useful representations, distinguish evidence from assumption, revise its account when the world changes, and learn methods that remain useful beyond the examples that taught them.</p>
        <p>These are not separate features. They are parts of one problem: how to build systems whose reasoning, learning and actions can be examined.</p>
      </div>
    </section>

    <section className="ve-foundations">
      <div className="ve-foundations-heading"><p className="ve-kicker">A CONNECTED FIELD</p><h2>Questions that meet at the foundations.</h2></div>
      <div className="ve-foundation-list">
        <article><span>01</span><div><h3>Representation and reasoning</h3><p>How can a system construct a model of its environment, preserve meaningful relationships and recognise when its assumptions no longer fit?</p></div><a href="/research/general-intelligence" aria-label="Explore representation and reasoning"><Arrow/></a></article>
        <article><span>02</span><div><h3>Evidence and memory</h3><p>How should information retain its origin, authority, timing and uncertainty as the underlying record changes?</p></div><a href="/research" aria-label="Explore evidence and memory"><Arrow/></a></article>
        <article><span>03</span><div><h3>Learning and transfer</h3><p>When does experience become a reusable method, and how can transfer be tested on problems not seen before?</p></div><a href="/research/comp-001" aria-label="Explore learning and transfer"><Arrow/></a></article>
        <article><span>04</span><div><h3>Agency and control</h3><p>What must remain true when a decision becomes an action, and how can the resulting state be independently established?</p></div><a href="/systems" aria-label="Explore agency and control"><Arrow/></a></article>
      </div>
    </section>

    <section className="ve-research-engineering ve-reference-directions">
      <div className="ve-re-section-head">
        <p className="ve-kicker">RESEARCH AND ENGINEERING</p>
        <span className="ve-reference-rule" aria-hidden="true"></span>
      </div>
      <div className="ve-re-grid">
        <article className="ve-re-card">
          <span className="ve-reference-number">01</span>
          <div>
            <h2>Understand the mechanisms.</h2>
            <p>We formulate research questions, develop mathematical models and test specific claims through controlled experiments.</p>
            <a className="ve-card-link" href="/research">Research at Vishn <Arrow/></a>
          </div>
        </article>
        <article className="ve-re-card">
          <span className="ve-reference-number">02</span>
          <div>
            <h2>Build systems that can be examined.</h2>
            <p>We develop computational systems around explicit state, bounded execution, evidence records and independent verification.</p>
            <a className="ve-card-link" href="/systems">Systems at Vishn <Arrow/></a>
          </div>
        </article>
      </div>
    </section>
  </div>;
}
