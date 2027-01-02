const papers = [
  {
    kind: 'FORMAL ANALYSIS',
    date: '30 DECEMBER 2026',
    title: 'The validation-to-effect gap in delegated action',
    summary: 'What must remain true between approving an operation and the moment it changes an external system?',
    href: '/research/decision-validity',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85',
    alt: 'Sculptural modern architecture seen from below.'
  },
  {
    kind: 'CONTROLLED SIMULATION',
    date: '24 DECEMBER 2026',
    title: 'Evidence-bound decisions under delayed correction',
    summary: 'How should a decision change when the information supporting it arrives late or is revised?',
    href: '/research/evidence-bound-decisions',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85',
    alt: 'A wide, quiet landscape beneath a changing sky.'
  },
  {
    kind: 'SYNTHETIC STUDY',
    date: '23 DECEMBER 2026',
    title: 'When many reports are only one source',
    summary: 'When does apparent agreement conceal a shared origin?',
    href: '/research/correlated-evidence',
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85',
    alt: 'Ocean waves and the layered movement of water.'
  }
];

const questions = [
  ['Representation and reasoning', 'How can a system build a useful model of the world, preserve the relationships that matter and recognise when its assumptions no longer fit?'],
  ['Evidence and memory', 'How should information retain its origin, authority, timing and uncertainty as the underlying record changes?'],
  ['Learning and generalisation', 'When does experience become a reusable method, and how can transfer be tested on unfamiliar problems?'],
  ['Agency and control', 'What must remain true when reasoning becomes action, and how can the resulting state be independently established?']
];

function Arrow() {
  return <svg className="vh-arrow-mark" viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function HomePageEditorial() {
  return <div className="vh-home-rebuilt">
    <section className="vh-home-hero">
      <div className="vh-home-hero-copy">
        <p className="vh-home-eyebrow">VISHN <span>·</span> INDEPENDENT RESEARCH AND ENGINEERING</p>
        <h1>Intelligence is built in the work between answers.</h1>
        <p className="vh-home-introduction">A capable system must do more than produce a plausible response. It must form useful models, preserve the basis of what it knows, learn from evidence and establish whether its actions worked.</p>
        <p className="vh-home-supporting">Vishn is an independent research initiative investigating the mathematical and computational foundations of these abilities. We move from precise questions to working mechanisms and controlled evaluation.</p>
        <div className="vh-home-actions">
          <a className="vh-home-primary" href="/research">Explore the research <Arrow/></a>
          <a className="vh-home-secondary" href="/company">About Vishn</a>
        </div>
        <div className="vh-home-proofline"><span>MATHEMATICS</span><span>COMPUTATION</span><span>EXPERIMENT</span></div>
      </div>
      <figure className="vh-home-hero-image">
        <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1800&q=90" alt="A quiet museum gallery with classical paintings and warm natural light." fetchPriority="high" />
        <figcaption><span>FORM AND INQUIRY</span><span>Research begins with what can be examined.</span></figcaption>
      </figure>
    </section>

    <section className="vh-home-thesis">
      <p className="vh-home-label">THE CENTRAL QUESTION</p>
      <div>
        <h2>Can a system keep its understanding connected to the world?</h2>
        <p>That question runs through representation, reasoning, memory, learning and action. A conclusion is only as sound as the evidence beneath it. A method is only useful if it transfers. An action is only complete when its effects have been checked.</p>
      </div>
    </section>

    <section className="vh-home-research-engineering">
      <div className="vh-home-section-head">
        <div><p className="vh-home-label">SELECTED RESEARCH</p><h2>Specific questions. Inspectable work.</h2></div>
        <p>Our current publications examine how evidence changes, how decisions remain valid and how apparent agreement can hide dependence. Each paper states its method and its limits.</p>
      </div>
      <div className="vh-home-paper-grid">
        {papers.map((paper, index) => <article className="vh-home-paper" key={paper.href}>
          <a className="vh-home-paper-image" href={paper.href} aria-label={paper.title}>
            <img src={paper.image} alt={paper.alt} loading="lazy" decoding="async"/>
          </a>
          <div className="vh-home-paper-meta"><span>0{index + 1} / {paper.kind}</span><time>{paper.date}</time></div>
          <h3><a href={paper.href}>{paper.title}</a></h3>
          <p>{paper.summary}</p>
          <a className="vh-home-paper-link" href={paper.href}>Read the research <Arrow/></a>
        </article>)}
      </div>
      <a className="vh-home-all-research" href="/research">View the research archive <Arrow/></a>
    </section>

    <section className="vh-home-questions">
      <div className="vh-home-section-head"><div><p className="vh-home-label">RESEARCH DIRECTIONS</p><h2>Four connected problems.</h2></div><p>These are not separate disciplines inside a system. They constrain one another, and progress in one must be tested against the others.</p></div>
      <div className="vh-home-question-grid">
        {questions.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
      </div>
    </section>

    <section className="vh-home-method">
      <div><p className="vh-home-label">THE METHOD</p><h2>Make the claim precise. Build the mechanism. Try to break it.</h2></div>
      <div className="vh-home-method-grid">
        <article><span>01</span><h3>Specify</h3><p>Define the question, assumptions, relevant state and conditions that would count against the claim.</p></article>
        <article><span>02</span><h3>Implement</h3><p>Build a working mechanism with explicit inputs, bounded execution and records that can be inspected.</p></article>
        <article><span>03</span><h3>Evaluate</h3><p>Compare with baselines, test failure cases and report what the evidence does—and does not—establish.</p></article>
      </div>
    </section>

    <section className="vh-home-closing">
      <p className="vh-home-label">AN OPEN RESEARCH RECORD</p>
      <h2>Progress should be visible, reproducible and honest.</h2>
      <p>We distinguish a proposal from an implementation, an implementation from an evaluation, and a measured result from a broader claim. The work is early. The standard is not.</p>
      <a href="/systems">Examine the systems and their limits <Arrow/></a>
    </section>
  </div>;
}
